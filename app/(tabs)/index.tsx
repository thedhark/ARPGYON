import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  MessageCircle,
  Heart,
  Repeat2,
  Bookmark,
  Send,
  ListFilter,
  BadgeCheck,
  MoreVertical,
} from 'lucide-react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import PremiumHeader from '@/components/PremiumHeader';

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

const FEED_ITEMS = [
  {
    id: '1',
    type: 'single' as const,
    authorName: '',
    authorRole: '',
    postAge: '',
    authorAvatar: '',
    caption: '',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=80',
    location: 'Hyderabad, India',
    views: '13.0K views',
    comments: 100,
  },
  {
    id: '2',
    type: 'double' as const,
    authorName: 'Dr. Sarah Bennett',
    authorRole: 'Cardiologist',
    postAge: '2h',
    authorAvatar: 'https://i.pravatar.cc/100?u=doctor-profile',
    caption:
      'Just published a new case study on Cardiac Arrest recovery rates in rural areas. The data is promising! #Cardiology #MedFlames',
    leftImage: '',
    rightImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&q=80',
    location: 'London, UK',
    views: '546 views',
    comments: 5,
  },
];

const PROFILE_STACK_IMAGES = [
  'https://i.pravatar.cc/100?u=top-right-1',
  'https://i.pravatar.cc/100?u=top-right-2',
];

function FeedCard({
  item,
  index,
}: {
  item: (typeof FEED_ITEMS)[0];
  index: number;
}) {
  const { colors } = useTheme();
  const openSpaces = () => {
    Haptics.selectionAsync();
    router.push('/spaces');
  };

  return (
    <AnimatedTouchableOpacity
      entering={FadeInDown.delay(120 + index * 80).springify()}
      activeOpacity={0.86}
      style={[styles.card, { borderColor: colors.border }]}
      onPress={() => Haptics.selectionAsync()}
    >
        {!!item.authorName && (
          <>
            <View style={styles.postHeader}>
              <TouchableOpacity activeOpacity={0.85} onPress={openSpaces}>
                <Image source={{ uri: item.authorAvatar }} style={styles.postAvatar} />
              </TouchableOpacity>
              <View style={styles.postAuthorMeta}>
                <View style={styles.postNameRow}>
                  <Text style={[styles.postAuthorName, { color: colors.text }]}>{item.authorName}</Text>
                  <BadgeCheck size={17} color="#23a3f8" />
                </View>
                <Text style={[styles.postAuthorSub, { color: colors.textMuted }]}>
                  {item.authorRole} {'\u00B7'} {item.postAge}
                </Text>
              </View>
              <TouchableOpacity onPress={() => Haptics.selectionAsync()}>
                <MoreVertical size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
            {!!item.caption && (
              <Text style={[styles.captionText, { color: colors.text }]}>
                {item.caption}
              </Text>
            )}
          </>
        )}

        {item.type === 'single' ? (
          <Image source={{ uri: item.image }} style={styles.primaryImage} />
        ) : (
          <View style={styles.doubleWrap}>
            {item.leftImage ? (
              <Image source={{ uri: item.leftImage }} style={styles.doubleImage} />
            ) : (
              <View style={styles.doublePlaceholder} />
            )}
            <Image source={{ uri: item.rightImage }} style={styles.doubleImage} />
          </View>
        )}

        <View style={styles.metaRow}>
          <View style={styles.reactors}>
            <View style={[styles.reactorDot, { backgroundColor: '#77e7bb' }]}>
              <Text style={styles.reactorText}>AD</Text>
            </View>
            <View style={[styles.reactorDot, { backgroundColor: '#efe9b3' }]}>
              <Text style={styles.reactorText}>RA</Text>
            </View>
            <Text style={[styles.metaText, { color: colors.textMuted }]}>reacted</Text>
          </View>
          <Text style={[styles.metaText, { color: colors.textSecondary }]}>{item.location}</Text>
          <View style={styles.viewsWrap}>
            <ListFilter size={14} color={colors.textMuted} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>{item.views}</Text>
          </View>
        </View>

      <View style={styles.actionRow}>
          <View style={styles.actionMetric}>
            <MessageCircle size={19} color={colors.textSecondary} />
            <Text style={[styles.metricText, { color: colors.textSecondary }]}>{item.comments}</Text>
          </View>
          <TouchableOpacity onPress={() => Haptics.selectionAsync()}>
            <Repeat2 size={19} color={colors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => Haptics.selectionAsync()}>
            <Heart size={19} color={colors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => Haptics.selectionAsync()}>
            <Send size={19} color={colors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => Haptics.selectionAsync()}>
            <Bookmark size={19} color={colors.textSecondary} />
          </TouchableOpacity>
      </View>
    </AnimatedTouchableOpacity>
  );
}

export default function HomeScreen() {
  const { colors } = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <PremiumHeader
        title=""
        hideText
        leftAction={
          <TouchableOpacity
            style={styles.cornerStackBtn}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            onPress={() => {
              Haptics.selectionAsync();
              router.push('/spaces');
            }}
          >
            <View style={styles.cornerStackWrap}>
              <View style={[styles.cornerThumb, styles.cornerThumbBack]}>
                <Image
                  source={{ uri: PROFILE_STACK_IMAGES[0] }}
                  style={styles.cornerThumbImage}
                />
              </View>
              <View style={[styles.cornerThumb, styles.cornerThumbFront]}>
                <Image
                  source={{ uri: PROFILE_STACK_IMAGES[1] }}
                  style={styles.cornerThumbImage}
                />
              </View>
            </View>
          </TouchableOpacity>
        }
        rightAction={
          <TouchableOpacity
            style={[styles.messageBtn, { borderColor: colors.border }]}
            onPress={() => {
              Haptics.selectionAsync();
              router.push('/(tabs)/messages');
            }}
          >
            <MoreVertical size={18} color={colors.text} />
          </TouchableOpacity>
        }
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {FEED_ITEMS.map((item, i) => (
          <FeedCard key={item.id} item={item} index={i} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { paddingTop: 98, paddingHorizontal: 0, paddingBottom: 120 },
  card: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderRadius: 0,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  postHeader: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  postAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  postAuthorMeta: {
    flex: 1,
  },
  postNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  postAuthorName: {
    fontSize: 22,
    fontWeight: '800',
  },
  postAuthorSub: {
    marginTop: 2,
    fontSize: 11,
    fontWeight: '600',
  },
  captionText: {
    fontSize: 14,
    lineHeight: 20,
    paddingHorizontal: 16,
    paddingBottom: 10,
    fontWeight: '500',
  },
  primaryImage: {
    width: '100%',
    height: 220,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    marginHorizontal: 16,
    backgroundColor: '#eaecf2',
  },
  doubleWrap: { flexDirection: 'row', gap: 8, marginHorizontal: 16, marginBottom: 8 },
  doubleImage: { flex: 1, height: 190, borderRadius: 22, backgroundColor: '#eaecf2' },
  doublePlaceholder: { flex: 1, height: 190, borderRadius: 22, backgroundColor: '#eaecf2' },
  metaRow: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  reactors: { flexDirection: 'row', alignItems: 'center', gap: 4, flex: 1 },
  reactorDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reactorText: { fontSize: 9, fontWeight: '800', color: '#1d1d1d' },
  metaText: { fontSize: 11, fontWeight: '600' },
  viewsWrap: { flexDirection: 'row', alignItems: 'center', gap: 4, flex: 1, justifyContent: 'flex-end' },
  actionRow: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  actionMetric: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  metricText: { fontSize: 18, fontWeight: '500' },
  messageBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  cornerStackBtn: {
    width: 57,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cornerStackWrap: {
    width: 52,
    height: 36,
    position: 'relative',
  },
  cornerThumb: {
    position: 'absolute',
    width: 31,
    height: 31,
    borderRadius: 9,
    overflow: 'hidden',
    borderWidth: 1.2,
    borderColor: '#ffffff',
  },
  cornerThumbBack: {
    right: 0,
    top: 2,
  },
  cornerThumbFront: {
    right: 18,
    top: 4,
  },
  cornerThumbImage: {
    width: '100%',
    height: '100%',
  },
});
