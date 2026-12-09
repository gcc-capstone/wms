import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type ChecklistOption = {
  val: string;
  text: string;
};

type ChecklistField = {
  ClientFormFieldID: string;
  label: string;
  type: string;
  SortOrder: string;
  required: number;
  options?: ChecklistOption[];
};

type TaskChecklistProps = {
  formFields: Record<string, ChecklistField> | ChecklistField[];
};

export function TaskChecklist({ formFields }: TaskChecklistProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const fields = Object.values(formFields).sort(
    (first, second) => Number(first.SortOrder) - Number(second.SortOrder)
  );

  function setAnswer(fieldId: string, value: string) {
    setAnswers((previous) => ({ ...previous, [fieldId]: value }));
  }

  return (
    <View style={styles.checklist}>
      <Text style={styles.heading}>Checklist</Text>

      {fields.length === 0 && <Text>No checklist items for this task.</Text>}

      {fields.map((field) => (
        <View key={field.ClientFormFieldID} style={styles.field}>
          <Text style={styles.label}>
            {field.label.replace(/\\\//g, "/")}
            {field.required === 1 ? " *" : ""}
          </Text>

          {field.type === "button_select" && (
            <View style={styles.buttonRow}>
              {field.options?.map((option) => (
                <Pressable
                  key={option.val}
                  accessibilityRole="radio"
                  accessibilityLabel={`${field.label.replace(/\\\//g, "/")}: ${option.text.replace(/\\\//g, "/")}`}
                  accessibilityState={{ checked: answers[field.ClientFormFieldID] === option.val }}
                  aria-checked={answers[field.ClientFormFieldID] === option.val}
                  style={[
                    styles.option,
                    answers[field.ClientFormFieldID] === option.val && styles.selected,
                  ]}
                  onPress={() => setAnswer(field.ClientFormFieldID, option.val)}
                >
                  <Text>{option.text.replace(/\\\//g, "/")}</Text>
                </Pressable>
              ))}
            </View>
          )}

          {field.type === "select" && (
            <View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={field.label.replace(/\\\//g, "/")}
                accessibilityState={{ expanded: openDropdown === field.ClientFormFieldID }}
                aria-expanded={openDropdown === field.ClientFormFieldID}
                style={styles.input}
                onPress={() =>
                  setOpenDropdown((previous) =>
                    previous === field.ClientFormFieldID ? null : field.ClientFormFieldID
                  )
                }
              >
                <Text>
                  {field.options?.find((option) => option.val === answers[field.ClientFormFieldID])
                    ?.text.replace(/\\\//g, "/") ?? "Select an answer"}
                </Text>
              </Pressable>
              {openDropdown === field.ClientFormFieldID &&
                field.options?.map((option) => (
                  <Pressable
                    key={option.val}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: answers[field.ClientFormFieldID] === option.val }}
                    aria-checked={answers[field.ClientFormFieldID] === option.val}
                    style={styles.option}
                    onPress={() => {
                      setAnswer(field.ClientFormFieldID, option.val);
                      setOpenDropdown(null);
                    }}
                  >
                    <Text>{option.text.replace(/\\\//g, "/")}</Text>
                  </Pressable>
                ))}
            </View>
          )}

          {(field.type === "text" || field.type === "textarea") && (
            <TextInput
              accessibilityLabel={field.label.replace(/\\\//g, "/")}
              style={[styles.input, field.type === "textarea" && styles.multiline]}
              multiline={field.type === "textarea"}
              placeholder="Enter an answer"
              value={answers[field.ClientFormFieldID] ?? ""}
              onChangeText={(text) => setAnswer(field.ClientFormFieldID, text)}
            />
          )}

          {(field.type === "button_select" || field.type === "select") &&
            (!field.options || field.options.length === 0) && (
              <Text>No options available for this question.</Text>
            )}
          {!["button_select", "select", "text", "textarea"].includes(field.type) && (
            <Text>Unsupported answer type: {field.type}</Text>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  checklist: {
    gap: 12,
  },
  heading: {
    fontSize: 18,
    fontWeight: "600",
  },
  field: {
    gap: 4,
    paddingVertical: 8,
  },
  label: {
    fontWeight: "500",
  },
  buttonRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  option: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 4,
    padding: 10,
  },
  selected: {
    backgroundColor: "#cce4ff",
    borderColor: "#356ca5",
  },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 4,
    padding: 10,
  },
  multiline: {
    minHeight: 80,
    textAlignVertical: "top",
  },
});
