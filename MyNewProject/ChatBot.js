import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';

const App = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);

  const handleSendMessage = () => {
    if (!input.trim()) return;

    const userMessage = { text: input, sender: 'user' };
    setMessages(prevMessages => [...prevMessages, userMessage]);
    setInput('');

    let botResponse;

    // Simple rules
    const lower = input.toLowerCase();
    if (lower.includes('hello') || lower.includes('hi')) {
      botResponse = 'Hi there! 👋 What’s your name?';
    } else if (lower.includes('my name is')) {
      const name = input.split(' ').slice(-1)[0];
      botResponse = `Nice to meet you, ${name}! 😊 How are you feeling today?`;
    } else if (lower.includes('how are you')) {
      botResponse = "I'm doing great, thanks! Do you like using chatbots?";
    } else if (lower.includes('yes')) {
      botResponse = "Awesome! 🎉 What do you usually use chatbots for?";
    } else if (lower.includes('no')) {
      botResponse = "Oh, I see 😅. What would make a chatbot useful for you?";
    } else if (lower.includes('weather')) {
      botResponse = "I can’t check the weather right now 🌦️, but I hope it's sunny where you are!";
    } else if (lower.includes('bye')) {
      botResponse = "Goodbye! 👋 It was nice chatting with you!";
    } else {
      botResponse = "Hmm 🤔 I didn’t get that. Could you tell me more?";
    }

    const botMessage = { text: botResponse, sender: 'bot' };
    setTimeout(() => {
      setMessages(prevMessages => [...prevMessages, botMessage]);
    }, 500);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView style={styles.messages} contentContainerStyle={{ paddingVertical: 10 }}>
        {messages.map((message, index) => (
          <View
            key={index}
            style={[
              styles.messageBubble,
              message.sender === 'user' ? styles.userBubble : styles.botBubble
            ]}
          >
            <Text style={styles.messageText}>
              {message.text}
            </Text>
          </View>
        ))}
      </ScrollView>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Type a message..."
          placeholderTextColor="#999"
        />
        <Button title="Send" onPress={handleSendMessage} color="#4a90e2" />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f9',
  },
  messages: {
    flex: 1,
    paddingHorizontal: 10,
  },
  messageBubble: {
    maxWidth: '75%',
    padding: 12,
    marginVertical: 6,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#4a90e2',
    borderBottomRightRadius: 0,
  },
  botBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#e5e5ea',
    borderBottomLeftRadius: 0,
  },
  messageText: {
    fontSize: 16,
    color: '#000',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    height: 45,
    borderRadius: 22,
    paddingHorizontal: 15,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
    fontSize: 16,
  },
});

export default App;
