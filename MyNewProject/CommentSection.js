import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";

export default function CommentSection() {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const addComment = () => {
    if (!text.trim()) return;
    setComments([{ id: Date.now().toString(), body: text.trim() }, ...comments]);
    setText("");
  };

  const deleteComment = (id) => {
    setComments(comments.filter((c) => c.id !== id));
  };

  return (
    <View style={styles.screen}>
      <View style={styles.container}>
        <Text style={styles.title}>💬 Comments</Text>

        {/* Input Box */}
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder="Write a comment..."
            placeholderTextColor="#888"
          />
          <TouchableOpacity
            style={[styles.postBtn, !text.trim() && styles.postBtnDisabled]}
            onPress={addComment}
            disabled={!text.trim()}
          >
            <Text style={styles.postBtnText}>Post</Text>
          </TouchableOpacity>
        </View>

        {/* Comment List */}
        <FlatList
          data={comments}
          keyExtractor={(item) => item.id}
          style={{ width: "100%" }}
          renderItem={({ item }) => (
            <View style={styles.commentCard}>
              <Text style={styles.commentAuthor}>You</Text>
              <Text style={styles.commentBody}>{item.body}</Text>
              <TouchableOpacity
                onPress={() => deleteComment(item.id)}
                style={styles.deleteBtn}
              >
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>No comments yet. Be the first!</Text>
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center", // vertical center
    alignItems: "center", // horizontal center
    backgroundColor: "#f9f9f9",
  },
  container: {
    width: "90%",
    maxHeight: "80%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  inputRow: {
    flexDirection: "row",
    marginBottom: 15,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginRight: 8,
  },
  postBtn: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 16,
    borderRadius: 8,
    justifyContent: "center",
  },
  postBtnDisabled: {
    backgroundColor: "#ccc",
  },
  postBtnText: {
    color: "white",
    fontWeight: "600",
  },
  commentCard: {
    backgroundColor: "#fefefe",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  commentAuthor: {
    fontWeight: "bold",
    marginBottom: 4,
    color: "#2563eb",
  },
  commentBody: {
    fontSize: 15,
    color: "#333",
    marginBottom: 6,
  },
  deleteBtn: {
    alignSelf: "flex-end",
  },
  deleteText: {
    color: "red",
    fontSize: 13,
  },
  empty: {
    textAlign: "center",
    color: "#888",
    marginTop: 20,
    fontStyle: "italic",
  },
});
