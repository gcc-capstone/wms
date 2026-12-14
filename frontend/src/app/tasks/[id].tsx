import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View, Button, TextInput, ScrollView } from "react-native";
import mockResponse from "../../../mock/message.json";
import { useState } from "react";

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const task = mockResponse.tasks.find((item) => item.TaskID === id);
  const fields = task
  ? Object.values(task.taskChecklist.formFields).sort(
      (a, b) => Number(a.SortOrder) - Number(b.SortOrder)
    )
  : [];
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

function updateAnswer(fieldId: string, value: string) {
  setAnswers((previous) => ({
    ...previous,
    [fieldId]: value,
  }));
}

  return (
  <ScrollView contentContainerStyle={styles.container}>
    <Text style={styles.title}>{task?.TaskName ?? "Task not found"}</Text>
    <Text>Task ID: {id}</Text>

    {fields.length === 0 && <Text>No checklist questions found.</Text>}

    {fields.map((field) => {
      const fieldId = field.FormFieldID;
      const answer = answers[fieldId] ?? "";

      return (
        <View key={fieldId} style={{ gap: 8 }}>
          <Text>{field.label}</Text>

          {field.type === "button_select" &&
            "options" in field &&
            field.options?.map((option) => (
              <Button
                key={option.val}
                title={`${answer === option.val ? "Selected: " : ""}${option.text.replaceAll("\\/", "/")}`}
                disabled={Boolean(task?.CompletedDate)}
                onPress={() => updateAnswer(fieldId, option.val)}
              />
            ))}

          {field.type === "select" && "options" in field && (
            <>
              <Button
                title={
                  field.options
                    ?.find((option) => option.val === answer)
                    ?.text.replaceAll("\\/", "/") ?? "Select an answer"
                }
                disabled={Boolean(task?.CompletedDate)}
                onPress={() =>
                  setOpenDropdown(openDropdown === fieldId ? null : fieldId)
                }
              />

              {openDropdown === fieldId &&
                field.options?.map((option) => (
                  <Button
                    key={option.val}
                    title={option.text.replaceAll("\\/", "/")}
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
              accessibilityLabel={field.label}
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
  </ScrollView>
);
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
  },
});