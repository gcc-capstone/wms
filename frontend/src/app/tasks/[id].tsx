import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View, Button, TextInput, ScrollView, Pressable } from "react-native";
import { useTasks } from "../../hooks/use-tasks";
import { useRef, useState, type ComponentRef } from "react";
import { hasMissingRequiredAnswers, isRequiredField, taskFields } from "../../services/task-state";
import { displayText } from "../../utils/display-text";

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, answers: taskAnswers, updateAnswer: updateTaskAnswer, submitTask } = useTasks();
  const task = tasks.find((item) => item.TaskID === id);
  const fields = task ? taskFields(task) : [];
  const answers = taskAnswers[id] ?? {};
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const missingAnswers = task ? hasMissingRequiredAnswers(task, answers) : false;
  const screenRef = useRef<ComponentRef<typeof View>>(null);
  const submitRef = useRef<ComponentRef<typeof View>>(null);
  const [confirmationBottom, setConfirmationBottom] = useState<number | null>(null);

  function openConfirmation() {
    // Measure relative to the screen so the overlay stays outside the scroll layout.
    submitRef.current?.measureInWindow((_x, buttonY) => {
      screenRef.current?.measureInWindow((_screenX, screenY, _width, height) => {
        setConfirmationBottom(screenY + height - buttonY + 8);
      });
    });
  }

function updateAnswer(fieldId: string, value: string) {
  updateTaskAnswer(id, fieldId, value);
}

  return (
  <View
    ref={screenRef}
    collapsable={false}
    style={styles.screen}
    onLayout={() => setConfirmationBottom(null)}
  >
  <ScrollView
    contentContainerStyle={styles.container}
    onScroll={() => setConfirmationBottom(null)}
    scrollEventThrottle={16}
  >
    <Text style={styles.title}>{task?.TaskName ?? "Task not found"}</Text>
    <Text>Task ID: {id}</Text>

    {fields.length === 0 && <Text>No checklist questions found.</Text>}

    {fields.map((field) => {
      const fieldId = field.FormFieldID;
      const answer = answers[fieldId] ?? "";

      return (
        <View key={fieldId} style={{ gap: 8 }}>
          <Text>
            {displayText(field.label)}
            {isRequiredField(field) && (
              <Text style={styles.required} accessibilityLabel="required"> *</Text>
            )}
          </Text>

          {field.type === "button_select" &&
            "options" in field &&
            field.options?.map((option) => (
              <Button
                key={option.val}
                title={`${answer === option.val ? "Selected: " : ""}${displayText(option.text)}`}
                disabled={Boolean(task?.CompletedDate)}
                onPress={() => updateAnswer(fieldId, option.val)}
              />
            ))}

          {field.type === "select" && "options" in field && (
            <>
              <Button
                title={
                  displayText(field.options
                    ?.find((option) => option.val === answer)
                    ?.text ?? "Select an answer")
                }
                disabled={Boolean(task?.CompletedDate)}
                onPress={() =>
                  setOpenDropdown(openDropdown === fieldId ? null : fieldId)
                }
              />

              {!task?.CompletedDate && openDropdown === fieldId &&
                field.options?.map((option) => (
                  <Button
                    key={option.val}
                    title={displayText(option.text)}
                    onPress={() => {
                      updateAnswer(fieldId, option.val);
                      setOpenDropdown(null);
                    }}
                  />
                ))}
            </>
          )}

          {(field.type === "text" || field.type === "textarea") && (
            <TextInput
              accessibilityLabel={displayText(field.label)}
              value={answer}
              onChangeText={(text) => updateAnswer(fieldId, text)}
              editable={!task?.CompletedDate}
              placeholder="Enter an answer"
              multiline={field.type === "textarea"}
              style={{ borderWidth: 1, padding: 8 }}
            />
          )}
        </View>
      );
    })}

    {task && (
      task.CompletedDate ? (
        <Text>Task completed. Answers are read-only.</Text>
      ) : (
        <View style={styles.submission}>
          {missingAnswers && <Text>Answer all required questions before submitting.</Text>}
          <View ref={submitRef} collapsable={false}>
            <Button
              title="Submit task"
              disabled={missingAnswers}
              onPress={openConfirmation}
            />
          </View>
        </View>
      )
    )}
  </ScrollView>
  {confirmationBottom !== null && task && !task.CompletedDate && !missingAnswers && (
    <View style={StyleSheet.absoluteFill} onAccessibilityEscape={() => setConfirmationBottom(null)}>
      <Pressable
        style={StyleSheet.absoluteFill}
        accessibilityRole="button"
        accessibilityLabel="Dismiss submission confirmation"
        onPress={() => setConfirmationBottom(null)}
      />
      <View style={[styles.confirmation, { bottom: confirmationBottom }]}>
        <Button
          title="Submit"
          accessibilityLabel="Confirm task submission"
          onPress={() => {
            setConfirmationBottom(null);
            setOpenDropdown(null);
            submitTask(task.TaskID);
          }}
        />
      </View>
    </View>
  )}
  </View>
);
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  confirmation: {
    position: "absolute",
    left: "50%",
    transform: [{ translateX: "-50%" }],
    minWidth: 140,
    padding: 8,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#dddddd",
    borderRadius: 8,
    elevation: 4,
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
  },
  required: {
    color: "#b91c1c",
  },
  submission: {
    marginTop: 64,
    gap: 8,
  },
  container: {
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
  },
});