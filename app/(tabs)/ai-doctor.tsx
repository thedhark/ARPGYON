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
  { id: 'report', label: 'Analyze Report', icon: FileText, color: '#4dabf7' },
  { id: 'labs', label: 'Suggested Labs', icon: Microscope, color: '#12b886' },
  { id: 'doc', label: 'Find Specialist', icon: Stethoscope, color: '#ff85a1' },
  { id: 'hosp', label: 'Top Hospitals', icon: Hospital, color: '#fab005' },
];

const GEMINI_API_KEY = 'AIzaSyDfROS3OI1BmsHL5bJbT4ruckkYxpVLyK4';
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${GEMINI_API_KEY}`;

const SYSTEM_PROMPT = `You are the Triangle Clinical AI, a high-fidelity health guide. 
Your goal is to triage symptoms, analyze lab reports, and suggest specialist routing.
ALWAYS respond with a "Clinical Action Plan" format.
Be precise, clinical, and data-driven. 
If the user mentions a specific ailment, suggest a specialist type (e.g. Cardiologist, ENT, Dermatologist).
Disclaimer: Remind users this is for guidance, not diagnosis.
Keep responses concise and structured.`;

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    type: 'ai',
    text: "Clinical Assistant Online. I can analyze diagnostic reports, triage acute symptoms, and route you to verified specialists. What clinical data can I process for you today?",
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
          return `Clinical System Notice: ${data.error.message || 'API Communication Error'}. Please verify clinical data link.`;
        }
        return "Clinical Assessment: The AI engine returned an unparseable response. Please refine your enquiry.";
      } catch (error) {
        console.error('Gemini Fetch Error:', error);
        return "I encountered a clinical connection error. Triage mode: Please rest and monitor vitals while I reconnect.";
      }
    };

    (async () => {
      const realResponse = await callGemini(textToSend);
      
      const lowerInput = textToSend.toLowerCase();
      let isSpecialist = lowerInput.includes('doctor') || lowerInput.includes('specialist') || lowerInput.includes('checkup');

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
          text: "Based on our triage, I recommend a consultation with this specialist.",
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
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView 
        ref={scrollRef}
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.chatScroll}
      >
        {/* Subtle Welcome */}
        <View style={styles.topActions}>
          <TouchableOpacity 
            style={[styles.historyBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
          >
             <History size={20} color={colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.clinicalHeader}>
            <Animated.View style={[styles.aiAvatarGlow, animatedGlow]}>
               <LinearGradient colors={['#00C6FF', '#0072FF']} style={styles.aiAvatar}>
                  <Brain size={20} color="#fff" />
               </LinearGradient>
            </Animated.View>
        </View>

        <View style={styles.disclaimer}>
           <ShieldAlert size={12} color={colors.textMuted} />
           <Text style={[styles.disclaimerText, { color: colors.textMuted }]}>AI provides guidance, not diagnosis. In emergencies, call 911.</Text>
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
                style={[styles.specialistCard, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#fff', borderColor: colors.border }]}
                onPress={() => router.push('/labs')}
              >
                <View style={styles.cardHeader}>
                  <Image source={{ uri: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200' }} style={styles.specialistImg} />
                  <View>
                    <Text style={[styles.specialistName, { color: colors.text }]}>Dr. Ramesh Babu</Text>
                    <Text style={[styles.specialistRole, { color: colors.textSecondary }]}>Chief of Cardiology • 4.9⭐</Text>
                  </View>
                </View>
                <View style={[styles.bookPill, { backgroundColor: colors.accent }]}>
                   <Text style={styles.bookText}>Book Clinical Consult</Text>
                   <ArrowRight size={14} color="#fff" />
                </View>
              </TouchableOpacity>
            ) : (
              <View style={[
                styles.bubble,
                msg.type === 'user' ? [styles.userBubble, { backgroundColor: colors.accent }] : [styles.aiBubble, { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#f0f2f5' }]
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
             <View style={[styles.aiBubble, { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#f0f2f5' }]}>
                <View style={styles.dotRow}>
                   <Activity size={16} color={colors.accent} />
                   <Text style={[styles.thinkingText, { color: colors.textSecondary }]}>Analyzing clinical data...</Text>
                </View>
             </View>
          </Animated.View>
        )}
      </ScrollView>

      {/* Smart Actions & Composer */}
      <View style={styles.composerContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.actionScroll}>
          {SMART_ACTIONS.map((action, idx) => {
            const Icon = action.icon;
            return (
              <TouchableOpacity 
                key={action.id}
                onPress={() => sendMessage(action.label)}
                style={[styles.actionPill, { backgroundColor: colors.surface, borderColor: colors.border }]}
              >
                <Icon size={14} color={action.color} />
                <Text style={[styles.actionLabel, { color: colors.textSecondary }]}>{action.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <BlurView intensity={isDark ? 30 : 60} tint={isDark ? "dark" : "light"} style={styles.composerBlur}>
          <Animated.View 
            style={[
              styles.composerFrame, 
              { 
                backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.95)', 
                borderColor: colors.border 
              }
            ]}
          >
            <TouchableOpacity style={styles.utilBtn}>
               <FileCheck size={20} color={colors.accent} />
            </TouchableOpacity>
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Ask Triangle AI..."
              placeholderTextColor={colors.textMuted}
              style={[styles.input, { color: colors.text }]}
              multiline
              onFocus={() => Haptics.selectionAsync()}
            />
            <TouchableOpacity 
              style={[styles.sendBtn, { backgroundColor: input.trim() ? colors.accent : colors.surfaceElevated }]}
              onPress={() => sendMessage()}
            >
               <Send size={18} color={input.trim() ? "#fff" : colors.textMuted} />
            </TouchableOpacity>
          </Animated.View>
          <Text style={[styles.footerHint, { color: colors.textMuted }]}>AI Health Guide • Clinical Context Aware</Text>
        </BlurView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  chatScroll: { padding: 20, paddingBottom: 220, paddingTop: 40 },
  topActions: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 100,
  },
  historyBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clinicalHeader: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 15, 
    marginTop: 60, 
    marginBottom: 20,
    paddingHorizontal: 5
  },
  aiAvatarGlow: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#00C6FF',
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  aiAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clinicalTitle: { fontSize: 18, fontWeight: '900', letterSpacing: 0.5 },
  onlineStatus: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#12b886' },
  onlineText: { fontSize: 11, fontWeight: '700', opacity: 0.6 },

  disclaimer: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'center', marginBottom: 30, opacity: 0.7 },
  disclaimerText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.5 },

  messageWrap: { marginBottom: 20, maxWidth: '85%' },
  userMsgWrap: { alignSelf: 'flex-end' },
  aiMsgWrap: { alignSelf: 'flex-start' },
  bubble: { paddingHorizontal: 16, paddingVertical: 12, borderRadius: 20 },
  userBubble: { borderBottomRightRadius: 4 },
  aiBubble: { borderBottomLeftRadius: 4 },
  msgText: { fontSize: 15, lineHeight: 22, fontWeight: '500' },
  userText: { color: '#fff', fontWeight: '600' },
  msgTime: { fontSize: 10, fontWeight: '600', marginTop: 4, alignSelf: 'flex-end', opacity: 0.5 },

  specialistCard: {
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    width: width * 0.8,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 15 },
  specialistImg: { width: 48, height: 48, borderRadius: 24 },
  specialistName: { fontSize: 16, fontWeight: '800' },
  specialistRole: { fontSize: 12, fontWeight: '600' },
  bookPill: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 12, borderRadius: 12 },
  bookText: { color: '#fff', fontSize: 13, fontWeight: '900' },

  thinkingBubble: { alignSelf: 'flex-start', marginBottom: 20 },
  dotRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  thinkingText: { fontSize: 13, fontWeight: '700' },

  composerContainer: {
    position: 'absolute',
    bottom: 100,
    left: 12,
    right: 12,
    zIndex: 1000,
  },
  actionScroll: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    gap: 8,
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
    fontSize: 11,
    fontWeight: '800',
  },
  composerBlur: {
    borderRadius: 32,
    overflow: 'hidden',
    padding: 2,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  composerFrame: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 6,
    borderRadius: 30,
    gap: 8,
    minHeight: 56,
  },
  utilBtn: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  input: { 
    flex: 1, 
    fontSize: 16, 
    fontWeight: '500', 
    maxHeight: 150, 
    paddingHorizontal: 8,
    paddingTop: 12,
    paddingBottom: 12,
  },
  sendBtn: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  footerHint: { marginTop: 10, textAlign: 'center', fontSize: 9, fontWeight: '800', letterSpacing: 1, opacity: 0.5, paddingBottom: 8 },
});
