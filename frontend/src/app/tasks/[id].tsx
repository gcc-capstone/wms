import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View, Button, TextInput } from "react-native";
import mockResponse from "../../../mock/message.json";
import { useState } from "react";

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const task = mockResponse.tasks.find((item) => item.TaskID === id);
  const firstField = task && Object.values(task.taskChecklist.formFields)[0];
  const [answer, setAnswer] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{task?.TaskName ?? "Task not found"}</Text>
      <Text>Task ID: {id}</Text>
      {/* <Text>Task information and checklist will appear here.</Text> */}
      <Text>{firstField?.label ?? "No checklist question found"}</Text>
      {firstField?.type === "button_select" && "options" in firstField && firstField.options?.map((option) => (
        <Button
          key={option.val}
          title={`${answer === option.val ? "Selected: " : ""}${option.text.replaceAll("\\/", "/")}`}
          disabled={Boolean(task?.CompletedDate)}
          onPress={() => setAnswer(option.val)}
        />
      ))}
      {firstField?.type === "select" && "options" in firstField && (
        <>
          <Button
            title={
              firstField.options
                ?.find((option) => option.val === answer)
                ?.text.replaceAll("\\/", "/") ?? "Select an answer"
            }
            disabled={Boolean(task?.CompletedDate)}
            onPress={() => setDropdownOpen(!dropdownOpen)}
          />

          {dropdownOpen &&
            firstField.options?.map((option) => (
              <Button
                key={option.val}
                title={option.text.replaceAll("\\/", "/")}
                onPress={() => {
                  setAnswer(option.val);
                  setDropdownOpen(false);
                }}
              />
            ))}
        </>
      )}
      {(firstField?.type === "text" || firstField?.type === "textarea") && (
        <TextInput
          value={answer}
          onChangeText={setAnswer}
          editable={!task?.CompletedDate}
          placeholder="Enter an answer"
          multiline={firstField.type === "textarea"}
          style={{ borderWidth: 1, padding: 8 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
  },
});