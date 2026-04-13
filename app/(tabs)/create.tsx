import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
  FadeInDown,
  FadeIn,
} from 'react-native-reanimated';
import {
  Sparkles,
  Send,
  Lightbulb,
  Code,
  Palette,
  PenTool,
  Wand2,
  MessageCircle,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';

const { width } = Dimensions.get('window');

const SUGGESTIONS = [
  { id: '1', text: 'Help me brainstorm app ideas', icon: Lightbulb, color: '#ffc048' },
  { id: '2', text: 'Write a React component', icon: Code, color: '#00cec9' },
  { id: '3', text: 'Design a color palette', icon: Palette, color: '#fd79a8' },
  { id: '4', text: 'Draft a project proposal', icon: PenTool, color: '#6c5ce7' },
];

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

function OrbAnimation() {
  const { colors } = useTheme();
  const scale1 = useSharedValue(1);
  const scale2 = useSharedValue(1);
  const rotate = useSharedValue(0);

  useEffect(() => {
    scale1.value = withRepeat(
      withSequence(
        withTiming(1.2, { duration: 3000 }),
        withTiming(1, { duration: 3000 })
      ), -1, true
    );
    scale2.value = withRepeat(
      withSequence(
        withTiming(0.8, { duration: 2500 }),
        withTiming(1.1, { duration: 2500 })
      ), -1, true
    );
    rotate.value = withRepeat(
      withTiming(360, { duration: 12000 }), -1, false
    );
  }, []);

  const orb1Style = useAnimatedStyle(() => ({
    transform: [{ scale: scale1.value }, { rotate: `${rotate.value}deg` }],
  }));
  const orb2Style = useAnimatedStyle(() => ({
    transform: [{ scale: scale2.value }, { rotate: `${-rotate.value}deg` }],
  }));

  return (
    <View style={styles.orbContainer}>
      <Animated.View style={[styles.orb, styles.orb1, orb1Style]}>
        <LinearGradient
          colors={['rgba(108,92,231,0.3)', 'rgba(162,155,254,0.1)']}
          style={StyleSheet.absoluteFillObject}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
      </Animated.View>
      <Animated.View style={[styles.orb, styles.orb2, orb2Style]}>
        <LinearGradient
          colors={['rgba(0,206,201,0.2)', 'rgba(253,121,168,0.1)']}
          style={StyleSheet.absoluteFillObject}
          start={{ x: 1, y: 0 }}
          end={{ x: 0, y: 1 }}
        />
      </Animated.View>
      <View style={styles.orbCenter}>
        <Sparkles size={36} color={colors.accent} strokeWidth={1.5} />
      </View>
    </View>
  );
}

function SuggestionPill({ item, index, onPress }: { item: typeof SUGGESTIONS[0]; index: number; onPress: () => void }) {
  const { isDark, colors } = useTheme();
  const scale = useSharedValue(1);
  const Icon = item.icon;

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View entering={FadeInDown.delay(300 + index * 80).springify()}>
      <Animated.View style={animStyle}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPressIn={() => { scale.value = withSpring(0.95); }}
          onPressOut={() => { scale.value = withSpring(1); }}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onPress();
          }}
          style={[
            styles.suggestion,
            { backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)', borderColor: colors.border },
          ]}
        >
          <View style={[styles.suggestionIcon, { backgroundColor: item.color + '18' }]}>
            <Icon size={16} color={item.color} />
          </View>
          <Text style={[styles.suggestionText, { color: colors.text }]}>{item.text}</Text>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

function ChatBubble({ message }: { message: Message }) {
  const { isDark, colors } = useTheme();

  if (message.isUser) {
    return (
      <Animated.View entering={FadeInDown.springify()} style={styles.userBubbleWrap}>
        <LinearGradient
          colors={[colors.accent, colors.accentLight]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.userBubble}
        >
          <Text style={styles.userBubbleText}>{message.text}</Text>
        </LinearGradient>
      </Animated.View>
    );
  }

  return (
    <Animated.View entering={FadeInDown.springify()} style={styles.aiBubbleWrap}>
      <View style={[styles.aiBubble, { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)' }]}>
        <View style={styles.aiHeader}>
          <Sparkles size={14} color={colors.accent} />
          <Text style={[styles.aiLabel, { color: colors.accent }]}>Triangle AI</Text>
        </View>
        <Text style={[styles.aiBubbleText, { color: colors.text }]}>{message.text}</Text>
      </View>
    </Animated.View>
  );
}

export default function CreateScreen() {
  const { isDark, colors } = useTheme();
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    const userMsg: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      isUser: true,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "That's a fascinating direction! Here are some ideas to explore:\n\n• Start with a clear problem statement\n• Research existing solutions\n• Identify your unique angle\n• Build a rapid prototype\n\nWant me to dive deeper into any of these?",
        "Great question! Let me think about this...\n\nI'd recommend a component-based approach with reactive state management. This ensures scalability and maintainability as your project grows.",
        "I love this concept! Here's a structured approach:\n\n1. Define your core value proposition\n2. Map out the user journey\n3. Create wireframes for key screens\n4. Build an MVP with essential features\n\nShall I help with any specific step?",
      ];
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: responses[Math.floor(Math.random() * responses.length)],
        isUser: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const hasMessages = messages.length > 0;

  return (
    <KeyboardAvoidingView
      style={[styles.screen, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          !hasMessages && styles.scrollContentCentered,
        ]}
      >
        {!hasMessages ? (
          <>
            {/* Empty state with orb */}
            <Animated.View entering={FadeIn.delay(100)}>
              <OrbAnimation />
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.emptyTextWrap}>
              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                Ask Triangle AI
              </Text>
              <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
                Your creative copilot for ideas, code, design, and more
              </Text>
            </Animated.View>

            {/* Suggestions */}
            <View style={styles.suggestionsGrid}>
              {SUGGESTIONS.map((item, i) => (
                <SuggestionPill
                  key={item.id}
                  item={item}
                  index={i}
                  onPress={() => sendMessage(item.text)}
                />
              ))}
            </View>
          </>
        ) : (
          <View style={styles.messagesContainer}>
            {messages.map((msg) => (
              <ChatBubble key={msg.id} message={msg} />
            ))}
            {isTyping && (
              <Animated.View entering={FadeIn} style={styles.typingWrap}>
                <View style={[styles.typingIndicator, { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)' }]}>
                  <Sparkles size={14} color={colors.accent} />
                  <Text style={[styles.typingText, { color: colors.textMuted }]}>Thinking...</Text>
                </View>
              </Animated.View>
            )}
          </View>
        )}
      </ScrollView>

      {/* Input bar */}
      <View style={[styles.inputContainer, { borderTopColor: colors.border }]}>
        <View style={[
          styles.inputBar,
          {
            backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
            borderColor: colors.border,
          }
        ]}>
          <Wand2 size={18} color={colors.textMuted} />
          <TextInput
            value={inputText}
            onChangeText={setInputText}
            placeholder="Ask anything..."
            placeholderTextColor={colors.textMuted}
            style={[styles.input, { color: colors.text }]}
            multiline
            onSubmitEditing={() => sendMessage(inputText)}
          />
          <TouchableOpacity
            onPress={() => sendMessage(inputText)}
            disabled={!inputText.trim()}
            style={[styles.sendBtn, inputText.trim() ? { opacity: 1 } : { opacity: 0.3 }]}
          >
            <LinearGradient
              colors={[colors.accent, colors.accentLight]}
              style={styles.sendGradient}
            >
              <Send size={16} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { paddingTop: 80, paddingBottom: 100 },
  scrollContentCentered: { flexGrow: 1, justifyContent: 'center' },

  // Orb
  orbContainer: {
    width: 160,
    height: 160,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  orb: {
    position: 'absolute',
    borderRadius: 100,
    overflow: 'hidden',
  },
  orb1: { width: 160, height: 160 },
  orb2: { width: 120, height: 120 },
  orbCenter: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(108,92,231,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Empty state
  emptyTextWrap: { alignItems: 'center', paddingHorizontal: 40 },
  emptyTitle: { fontSize: 26, fontWeight: '800', letterSpacing: -0.5, textAlign: 'center' },
  emptySubtitle: { fontSize: 15, textAlign: 'center', marginTop: 8, lineHeight: 22 },

  // Suggestions
  suggestionsGrid: {
    paddingHorizontal: 20,
    marginTop: 28,
    gap: 10,
  },
  suggestion: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
  },
  suggestionIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  suggestionText: { fontSize: 14, fontWeight: '600', flex: 1 },

  // Messages
  messagesContainer: { paddingHorizontal: 16, paddingTop: 20, gap: 12 },
  userBubbleWrap: { alignItems: 'flex-end' },
  userBubble: {
    maxWidth: '80%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    borderBottomRightRadius: 6,
  },
  userBubbleText: { color: '#fff', fontSize: 15, lineHeight: 21 },
  aiBubbleWrap: { alignItems: 'flex-start' },
  aiBubble: {
    maxWidth: '85%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    borderBottomLeftRadius: 6,
  },
  aiHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  aiLabel: { fontSize: 12, fontWeight: '700' },
  aiBubbleText: { fontSize: 15, lineHeight: 22 },

  // Typing
  typingWrap: { paddingLeft: 4 },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  typingText: { fontSize: 13, fontWeight: '500' },

  // Input
  inputContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 100,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    gap: 10,
    minHeight: 48,
  },
  input: { flex: 1, fontSize: 15, maxHeight: 100 },
  sendBtn: {},
  sendGradient: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
