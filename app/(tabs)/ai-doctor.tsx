import React, { useState, useRef, useEffect } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Dimensions,
  Image,
} from 'react-native';
import Animated, { 
  FadeInDown, 
  FadeInUp, 
  FadeIn, 
  useAnimatedStyle, 
  useSharedValue, 
  withRepeat, 
  withTiming, 
  Layout
} from 'react-native-reanimated';
import { 
  Send, 
  Activity, 
  ShieldAlert, 
  History,
  FileCheck, 
  ChevronLeft, 
  ArrowRight,
  Brain,
  Search,
  FileText,
  Stethoscope,
  Microscope,
  Hospital
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useTheme } from '@/hooks/useTheme';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

type Message = {
  id: string;
  type: 'user' | 'ai';
  text: string;
  time: string;
  isSpecialistCard?: boolean;
};

const SMART_ACTIONS = [
  { id: 'report', label: 'Analyze Symptom', icon: FileText, color: '#4dabf7' },
  { id: 'labs', label: 'Book Diagnostic Labs', icon: Microscope, color: '#12b886' },
  { id: 'doc', label: 'Find Tirupati Specialist', icon: Stethoscope, color: '#ff85a1' },
  { id: 'hosp', label: 'Select Clinical Hub', icon: Hospital, color: '#fab005' },
];

const GEMINI_API_KEY = 'AIzaSyDfROS3OI1BmsHL5bJbT4ruckkYxpVLyK4';
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${GEMINI_API_KEY}`;

const SYSTEM_PROMPT = `You are the Aarogya Clinical AI, a high-fidelity clinical health guide. 
Your goal is to triage symptoms, analyze lab reports, and suggest specialist routing.
ALWAYS respond with a "Clinical Action Plan" format:
1. Symptom Triage & Analysis (Provide brief medical explanation)
2. Suggested Labs & Diagnostic Checks
3. Specialist Recommendation & Routing (Always route to relevant departments like Cardiology, Pulmonology, Pediatrics, etc.)

Be precise, highly professional, clinical, and data-driven.
Keep responses concise, clear, and perfectly formatted.`;

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    type: 'ai',
    text: "Welcome to Aarogya AI Clinic. I can analyze diagnostic reports, triage symptoms, and route you to verified SVIMS and local specialists. How can I assist you with your health today?",
    time: '12:00 PM',
  }
];

export default function AIDoctorScreen() {
  const { colors, isDark } = useTheme();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  const pulseValue = useSharedValue(0);
  useEffect(() => {
    pulseValue.value = withRepeat(withTiming(1, { duration: 2000 }), -1, true);
  }, []);

  const animatedGlow = useAnimatedStyle(() => ({
    opacity: pulseValue.value * 0.6 + 0.4,
    transform: [{ scale: pulseValue.value * 0.1 + 1 }],
  }));

  const sendMessage = (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim()) return;
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const userMsg: Message = {
      id: Date.now().toString(),
      type: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);

    // Live Gemini Integration
    const callGemini = async (prompt: string) => {
      try {
        const response = await fetch(GEMINI_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{ text: `${SYSTEM_PROMPT}\n\nUser Question: ${prompt}` }]
            }]
          })
        });
        const data = await response.json();
        
        if (data.candidates && data.candidates[0]?.content?.parts[0]?.text) {
          return data.candidates[0].content.parts[0].text;
        }
        
        console.warn('Unexpected Gemini Response Structure:', data);
        if (data.error) {
          return `Clinical Notice: ${data.error.message || 'API Communication Error'}. Please try again shortly.`;
        }
        return "Clinical Assessment: The AI engine returned an unparseable response. Please refine your inquiry.";
      } catch (error) {
        console.error('Gemini Fetch Error:', error);
        return "I encountered a clinical connection error. Please rest and monitor vitals while I reconnect.";
      }
    };

    (async () => {
      const realResponse = await callGemini(textToSend);
      
      const lowerInput = textToSend.toLowerCase();
      let isSpecialist = lowerInput.includes('doctor') || lowerInput.includes('specialist') || lowerInput.includes('checkup') || lowerInput.includes('heart') || lowerInput.includes('lung') || lowerInput.includes('pain');

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        text: realResponse,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      
      const nextMsgs = [aiMsg];
      
      if (isSpecialist) {
        nextMsgs.push({
          id: (Date.now() + 2).toString(),
          type: 'ai',
          text: "Based on our clinical triage, I highly recommend scheduling a consultation with Dr. Ramesh Babu (Chief Cardiologist, SVIMS).",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isSpecialistCard: true,
        });
      }

      setMessages(prev => [...prev, ...nextMsgs]);
      setIsThinking(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    })();
  };

  useEffect(() => {
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  }, [messages, isThinking]);

  return (
    <KeyboardAvoidingView 
      style={[styles.screen, { backgroundColor: colors.background }]} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 20}
    >
      {/* Premium Hospital-themed Header */}
      <View style={[styles.customHeader, { borderBottomColor: colors.border, backgroundColor: colors.background }]}>
        <View style={styles.headerLeft}>
          <Animated.View style={[styles.aiAvatarGlow, animatedGlow]}>
            <LinearGradient colors={['#0d5c75', '#063f52']} style={styles.aiAvatar}>
              <Brain size={20} color="#fff" />
            </LinearGradient>
          </Animated.View>
          <View>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Aarogya AI Clinic</Text>
            <View style={styles.onlineStatus}>
              <View style={styles.onlineDot} />
              <Text style={[styles.onlineText, { color: colors.textSecondary }]}>Active Clinical Triage</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity 
          style={[styles.historyBtnHeader, { borderColor: colors.border, backgroundColor: colors.surface }]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            setMessages(INITIAL_MESSAGES);
          }}
        >
          <History size={16} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Main Message Stream */}
      <ScrollView 
        ref={scrollRef}
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.chatScroll}
      >
        {/* Safe Clinical Disclaimer */}
        <View style={[styles.disclaimerContainer, { backgroundColor: isDark ? 'rgba(231, 76, 60, 0.08)' : '#fdf2f2', borderColor: isDark ? 'rgba(231, 76, 60, 0.2)' : '#fde8e8' }]}>
           <ShieldAlert size={14} color="#e74c3c" />
           <Text style={styles.disclaimerText}>Aarogya AI provides clinical guidance, not professional diagnosis. In emergency situations, call 108 immediately.</Text>
        </View>

        {messages.map((msg, idx) => (
          <Animated.View 
            key={msg.id}
            entering={FadeInUp.delay(50).springify()}
            style={[
              styles.messageWrap,
              msg.type === 'user' ? styles.userMsgWrap : styles.aiMsgWrap
            ]}
          >
            {msg.isSpecialistCard ? (
              <TouchableOpacity 
                activeOpacity={0.9}
                style={[styles.specialistCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                onPress={() => router.push('/spaces')}
              >
                <View style={styles.cardHeader}>
                  <Image source={{ uri: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200' }} style={styles.specialistImg} />
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.specialistName, { color: colors.text }]}>Dr. Ramesh Babu</Text>
                    <Text style={[styles.specialistRole, { color: colors.textSecondary }]}>Chief of Cardiology • SVIMS Hub</Text>
                    <Text style={[styles.specialistSub, { color: colors.accent }]}>4.9★ Rated • Top Practitioner</Text>
                  </View>
                </View>
                <View style={[styles.bookPill, { backgroundColor: colors.accent }]}>
                   <Text style={styles.bookText}>Schedule Appointment</Text>
                   <ArrowRight size={14} color="#fff" />
                </View>
              </TouchableOpacity>
            ) : (
              <View style={[
                styles.bubble,
                msg.type === 'user' ? [styles.userBubble, { backgroundColor: colors.accent }] : [styles.aiBubble, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]
              ]}>
                <Text style={[
                  styles.msgText,
                  msg.type === 'user' ? styles.userText : { color: colors.text }
                ]}>
                  {msg.text}
                </Text>
              </View>
            )}
            <Text style={[styles.msgTime, { color: colors.textMuted }]}>{msg.time}</Text>
          </Animated.View>
        ))}

        {isThinking && (
          <Animated.View entering={FadeIn} style={styles.thinkingBubble}>
             <View style={[styles.aiBubble, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}>
                <View style={styles.dotRow}>
                   <Activity size={16} color={colors.accent} />
                   <Text style={[styles.thinkingText, { color: colors.textSecondary }]}>Analyzing triage criteria...</Text>
                </View>
             </View>
          </Animated.View>
        )}
      </ScrollView>

      {/* Smart Actions & Responsive Composer (Standard Flex bottom) */}
      <View style={[styles.bottomComposerSection, { backgroundColor: colors.background, borderTopColor: colors.border }]}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.actionScroll}
          style={styles.actionScrollWrapper}
        >
          {SMART_ACTIONS.map((action, idx) => {
            const Icon = action.icon;
            return (
              <TouchableOpacity 
                key={action.id}
                onPress={() => sendMessage(action.label)}
                style={[styles.actionPill, { backgroundColor: colors.surface, borderColor: colors.border }]}
              >
                <Icon size={12} color={action.color} />
                <Text style={[styles.actionLabel, { color: colors.textSecondary }]}>{action.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.inputFrameContainer}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Type symptoms or clinical question..."
            placeholderTextColor={colors.textMuted}
            style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]}
            multiline
            onFocus={() => Haptics.selectionAsync()}
          />
          <TouchableOpacity 
            style={[styles.sendBtn, { backgroundColor: input.trim() ? colors.accent : colors.surfaceElevated }]}
            onPress={() => sendMessage()}
          >
             <Send size={16} color={input.trim() ? "#fff" : colors.textMuted} />
          </TouchableOpacity>
        </View>
        <Text style={[styles.footerHint, { color: colors.textMuted }]}>AI Health Guide • Clinical Context Aware</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  customHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 50 : 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  onlineStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#12b886',
  },
  onlineText: {
    fontSize: 11,
    fontWeight: '700',
  },
  historyBtnHeader: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiAvatarGlow: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatScroll: {
    padding: 16,
    paddingBottom: 24,
  },
  disclaimerContainer: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    gap: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  disclaimerText: {
    flex: 1,
    fontSize: 10,
    fontWeight: '700',
    lineHeight: 14,
    color: '#e74c3c',
  },
  messageWrap: {
    marginBottom: 16,
    maxWidth: '85%',
  },
  userMsgWrap: {
    alignSelf: 'flex-end',
  },
  aiMsgWrap: {
    alignSelf: 'flex-start',
  },
  bubble: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
  },
  userBubble: {
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    borderBottomLeftRadius: 4,
  },
  msgText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
  },
  userText: {
    color: '#fff',
  },
  msgTime: {
    fontSize: 9,
    fontWeight: '600',
    marginTop: 4,
    alignSelf: 'flex-end',
    opacity: 0.5,
  },
  specialistCard: {
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    width: width * 0.78,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  specialistImg: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  specialistName: {
    fontSize: 14,
    fontWeight: '900',
  },
  specialistRole: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 1,
  },
  specialistSub: {
    fontSize: 10,
    fontWeight: '800',
    marginTop: 2,
  },
  bookPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 10,
    borderRadius: 10,
  },
  bookText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '900',
  },
  thinkingBubble: {
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  dotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  thinkingText: {
    fontSize: 12,
    fontWeight: '700',
  },
  bottomComposerSection: {
    borderTopWidth: 1,
    paddingBottom: Platform.OS === 'ios' ? 24 : 12,
    paddingTop: 10,
  },
  actionScrollWrapper: {
    maxHeight: 46,
    marginBottom: 8,
  },
  actionScroll: {
    paddingHorizontal: 16,
    gap: 8,
    alignItems: 'center',
  },
  actionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  actionLabel: {
    fontSize: 10.5,
    fontWeight: '800',
  },
  inputFrameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 10,
  },
  input: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    paddingHorizontal: 18,
    fontSize: 14,
    fontWeight: '600',
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  footerHint: {
    marginTop: 8,
    textAlign: 'center',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
    opacity: 0.5,
  },
});
