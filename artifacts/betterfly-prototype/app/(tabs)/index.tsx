import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";
import { fontFamily, fontSize } from "@/constants/typography";
import { space, radius } from "@/constants/spacing";

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const DAY_STATUS = [
  "missed",
  "done",
  "done",
  "done",
  "done",
  "current",
  "upcoming",
] as const;

function AppBar({ topPad }: { topPad: number }) {
  return (
    <View style={[appBarStyles.container, { paddingTop: topPad + space.md }]}>
      <View style={appBarStyles.bfCircle}>
        <Text style={appBarStyles.bfText}>BF</Text>
      </View>

      <View style={appBarStyles.rewardPill}>
        <Text style={appBarStyles.rewardLabel}>Next reward</Text>
        <Image
          source={require("@/assets/images/butterfly-verified.png")}
          resizeMode="contain"
          style={appBarStyles.rewardButterfly}
        />
        <Text style={appBarStyles.rewardCount}>789</Text>
      </View>

      <View style={appBarStyles.bellWrapper}>
        <Feather name="bell" size={22} color={Colors.green[950]} />
        <View style={appBarStyles.bellDot} />
      </View>
    </View>
  );
}

function HeroScore({ value }: { value: string }) {
  return (
    <View style={heroStyles.container}>
      <View style={heroStyles.valueRow}>
        <Text style={heroStyles.value}>{value}</Text>
        <Image
          source={require("@/assets/images/butterfly-verified.png")}
          resizeMode="contain"
          style={heroStyles.butterflyIcon}
        />
      </View>
      <Text style={heroStyles.label}>Betterflies</Text>
    </View>
  );
}

function TabToggle({
  tabs,
  selected,
  onSelect,
}: {
  tabs: string[];
  selected: number;
  onSelect: (i: number) => void;
}) {
  return (
    <View style={tabStyles.container}>
      {tabs.map((tab, i) => (
        <Pressable
          key={tab}
          onPress={() => onSelect(i)}
          style={[tabStyles.chip, selected === i && tabStyles.chipActive]}
        >
          <Text
            style={[
              tabStyles.chipText,
              selected === i && tabStyles.chipTextActive,
            ]}
          >
            {tab}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

function ProfileCard() {
  return (
    <View style={cardStyles.card}>
      <View style={cardStyles.topRow}>
        <Text style={cardStyles.getStarted}>Get Started</Text>
        <View style={cardStyles.rewardBadge}>
          <Image
            source={require("@/assets/images/butterfly-verified.png")}
            resizeMode="contain"
            style={cardStyles.rewardIcon}
          />
          <Text style={cardStyles.rewardText}>+100</Text>
        </View>
      </View>

      <Text style={cardStyles.title}>Complete your profile</Text>
      <Text style={cardStyles.subtitle}>You're already 45% complete</Text>

      <View style={cardStyles.progressTrack}>
        <LinearGradient
          colors={[Colors.lime[400], "#FACC15"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[cardStyles.progressFill, { width: "45%" }]}
        />
      </View>

      <Pressable
        style={cardStyles.continueBtn}
        onPress={() => router.push("/signup")}
      >
        <Text style={cardStyles.continueBtnText}>Continue</Text>
        <Feather name="chevron-right" size={14} color={Colors.green[950]} />
      </Pressable>

      <Image
        source={require("@/assets/images/butterfly-verified.png")}
        resizeMode="contain"
        style={cardStyles.decorButterfly}
      />
    </View>
  );
}

function WeekTracker() {
  return (
    <View style={weekStyles.row}>
      {DAYS.map((day, i) => {
        const status = DAY_STATUS[i];
        return (
          <View key={day} style={weekStyles.dayCol}>
            <View
              style={[
                weekStyles.circle,
                status === "done" && weekStyles.circleDone,
                status === "current" && weekStyles.circleCurrent,
                status === "missed" && weekStyles.circleMissed,
                status === "upcoming" && weekStyles.circleUpcoming,
              ]}
            >
              {status === "done" && (
                <Feather
                  name="check"
                  size={14}
                  color={Colors.textInverse as string}
                />
              )}
              {status === "missed" && (
                <Feather name="x" size={14} color={Colors.neutral[400]} />
              )}
              {status === "current" && <View style={weekStyles.currentDot} />}
            </View>
            <Text
              style={[
                weekStyles.dayLabel,
                status === "current" && weekStyles.dayLabelActive,
              ]}
            >
              {day}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

function MissionScoreCard({
  score,
  icon,
  color,
  completed,
}: {
  score: number;
  icon: string;
  color: string;
  completed?: boolean;
}) {
  return (
    <View style={scoreStyles.card}>
      <View style={scoreStyles.topRow}>
        <View style={scoreStyles.badgeRow}>
          <Image
            source={require("@/assets/images/butterfly-verified.png")}
            resizeMode="contain"
            style={scoreStyles.badgeIcon}
          />
        </View>
        <Text style={scoreStyles.score}>{score}</Text>
      </View>
      <View style={scoreStyles.bottomRow}>
        <View style={[scoreStyles.activityCircle, { backgroundColor: color }]}>
          <Feather name={icon as any} size={20} color={Colors.green[950]} />
        </View>
        {completed && (
          <View style={scoreStyles.checkCircle}>
            <Feather
              name="check"
              size={18}
              color={Colors.textInverse as string}
            />
          </View>
        )}
      </View>
    </View>
  );
}

function BottomNavBar() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const bottomPad = isWeb ? 20 : Math.max(insets.bottom, 8);

  return (
    <View style={[navStyles.container, { paddingBottom: bottomPad }]}>
      <View style={navStyles.bar}>
        <View style={[navStyles.item, navStyles.itemActive]}>
          <Feather name="home" size={20} color={Colors.textInverse as string} />
          <Text style={[navStyles.label, navStyles.labelActive]}>Home</Text>
        </View>

        <View style={navStyles.item}>
          <View style={navStyles.avatarWrapper}>
            <View style={navStyles.avatarCircle}>
              <Feather name="user" size={16} color={Colors.neutral[300]} />
            </View>
            <View style={navStyles.onlineDot} />
          </View>
          <Text style={navStyles.label}>You</Text>
        </View>

        <View style={navStyles.item}>
          <Feather name="users" size={20} color={Colors.neutral[400]} />
          <Text style={navStyles.label}>Community</Text>
        </View>

        <View style={navStyles.item}>
          <Feather name="heart" size={20} color={Colors.neutral[400]} />
          <Text style={navStyles.label}>Marketplace</Text>
        </View>

        <View style={navStyles.buddyBtn}>
          <Image
            source={require("@/assets/images/buddy-nav.png")}
            resizeMode="cover"
            style={navStyles.buddyImage}
          />
        </View>
      </View>
    </View>
  );
}

export default function HomeTabScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const topPad = isWeb ? 67 : insets.top;
  const [statsTab, setStatsTab] = useState(0);
  const statValues = ["296", "12"];

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ height: topPad + 60 }} />

        <HeroScore value={statValues[statsTab]} />

        <TabToggle
          tabs={["All Time", "Today"]}
          selected={statsTab}
          onSelect={setStatsTab}
        />

        <View style={styles.contentArea}>
          <ProfileCard />

          <View style={styles.missionsSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Today's missions</Text>
              <Feather name="chevron-right" size={20} color={Colors.green[950]} />
            </View>

            <WeekTracker />

            <View style={styles.scoreRow}>
              <MissionScoreCard score={66} icon="activity" color={Colors.lime[300]} />
              <MissionScoreCard score={50} icon="droplet" color={Colors.lime[300]} completed />
            </View>
          </View>
        </View>

        <Pressable style={styles.restartBtn} onPress={() => router.replace("/")}>
          <Feather name="rotate-ccw" size={16} color={Colors.neutral[500]} />
          <Text style={styles.restartText}>Restart Onboarding</Text>
        </Pressable>

        <View style={{ height: 120 }} />
      </ScrollView>

      <AppBar topPad={topPad} />
      <BottomNavBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  scroll: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  contentArea: { paddingHorizontal: space["3xl"], gap: space["4xl"] },
  missionsSection: { gap: space["2xl"] },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xl,
    color: Colors.green[950],
  },
  scoreRow: {
    flexDirection: "row",
    gap: space["2xl"],
  },
  restartBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: space.md,
    marginTop: space["4xl"],
    paddingVertical: space["2xl"],
  },
  restartText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[500],
  },
});

const appBarStyles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: space["3xl"],
    paddingBottom: space.md,
    zIndex: 10,
  },
  bfCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: Colors.green[950],
    alignItems: "center",
    justifyContent: "center",
  },
  bfText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: Colors.green[950],
  },
  rewardPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
    borderWidth: 1.5,
    borderColor: Colors.green[950],
    paddingHorizontal: space["2xl"],
    paddingVertical: space.md,
    borderRadius: radius.xl,
  },
  rewardLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.green[950],
  },
  rewardButterfly: {
    width: 22,
    height: 22,
  },
  rewardCount: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: Colors.green[950],
  },
  bellWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.neutral[200] as string,
    alignItems: "center",
    justifyContent: "center",
  },
  bellDot: {
    position: "absolute",
    top: 8,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.red[400] as string,
    borderWidth: 1.5,
    borderColor: Colors.surfaceDefault as string,
  },
});

const heroStyles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingTop: space["4xl"],
    paddingBottom: space["2xl"],
  },
  valueRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  butterflyIcon: {
    width: 34,
    height: 34,
    marginLeft: -4,
    marginTop: space.md,
  },
  value: {
    fontFamily: fontFamily.display,
    fontSize: 110,
    lineHeight: 110,
    color: Colors.green[950],
  },
  label: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.lg,
    color: Colors.neutral[500],
    marginTop: space.sm,
  },
});

const tabStyles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    backgroundColor: Colors.neutral[200] as string,
    borderRadius: radius.alert,
    padding: 3,
    marginBottom: space["4xl"],
    borderWidth: 1,
    borderColor: Colors.neutral[300] as string,
  },
  chip: {
    paddingHorizontal: space["3xl"],
    paddingVertical: space.lg,
    borderRadius: radius.xl,
  },
  chipActive: {
    backgroundColor: Colors.surfaceRaised as string,
    shadowColor: Colors.green[950] as string,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  chipText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[400],
  },
  chipTextActive: {
    color: Colors.green[950],
    fontFamily: fontFamily.semibold,
  },
});

const cardStyles = StyleSheet.create({
  card: {
    backgroundColor: Colors.green[950],
    borderRadius: radius.lg,
    padding: space["3xl"],
    paddingBottom: space["4xl"],
    overflow: "hidden",
    minHeight: 210,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: space["3xl"],
  },
  getStarted: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.lime[400],
  },
  rewardBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.xs,
    backgroundColor: Colors.alpha.white10,
    paddingHorizontal: space.lg,
    paddingVertical: space.sm,
    borderRadius: radius.base,
  },
  rewardIcon: {
    width: 16,
    height: 16,
  },
  rewardText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: Colors.textInverse as string,
  },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xl,
    color: Colors.textInverse as string,
    marginBottom: space.xs,
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.alpha.white55,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.alpha.white12,
    marginTop: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: 8,
    borderRadius: 4,
  },
  continueBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.xs,
    backgroundColor: Colors.surfaceDefault as string,
    paddingHorizontal: space["3xl"],
    paddingVertical: space.lg,
    borderRadius: radius.lg,
    alignSelf: "flex-start",
    marginTop: space["3xl"],
  },
  continueBtnText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.green[950],
  },
  decorButterfly: {
    position: "absolute",
    right: -5,
    bottom: -5,
    width: 130,
    height: 130,
  },
});

const weekStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dayCol: {
    alignItems: "center",
    gap: space.sm,
  },
  circle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.neutral[200],
  },
  circleDone: {
    backgroundColor: Colors.green[950],
  },
  circleCurrent: {
    backgroundColor: Colors.cream[400] as string,
    borderWidth: 2,
    borderColor: Colors.green[950],
  },
  circleMissed: {
    backgroundColor: Colors.neutral[200] as string,
  },
  circleUpcoming: {
    backgroundColor: Colors.neutral[200],
  },
  currentDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.green[950],
  },
  dayLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    color: Colors.neutral[500],
  },
  dayLabelActive: {
    color: Colors.green[950],
    fontFamily: fontFamily.bold,
  },
});

const scoreStyles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Colors.surfaceRaised as string,
    borderRadius: radius.base,
    padding: space["2xl"],
    minHeight: 120,
    justifyContent: "space-between",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  badgeIcon: {
    width: 20,
    height: 20,
  },
  score: {
    fontFamily: fontFamily.display,
    fontSize: fontSize["3xl"],
    lineHeight: 40,
    color: Colors.green[950],
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: space["2xl"],
  },
  activityCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  checkCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.green[950],
    alignItems: "center",
    justifyContent: "center",
  },
});

const navStyles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: space.lg,
  },
  bar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.green[950],
    borderRadius: radius.alert,
    paddingVertical: space.sm,
    paddingLeft: space.sm,
    paddingRight: space.sm,
    height: 68,
  },
  item: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: space.xs,
    paddingVertical: space.md,
    borderRadius: 22,
  },
  itemActive: {
    backgroundColor: Colors.alpha.white12,
    paddingVertical: space.lg,
    paddingHorizontal: space.xs,
  },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize["2xs"],
    color: Colors.neutral[400],
  },
  labelActive: {
    color: Colors.textInverse as string,
    fontFamily: fontFamily.semibold,
  },
  avatarWrapper: {
    position: "relative",
  },
  avatarCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.alpha.white30,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.alpha.white8,
  },
  onlineDot: {
    position: "absolute",
    top: -1,
    right: -1,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.lime[400],
    borderWidth: 1.5,
    borderColor: Colors.green[950],
  },
  buddyBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    overflow: "hidden",
    backgroundColor: Colors.surfaceDarkAlt as string,
    marginLeft: 4,
    borderWidth: 2,
    borderColor: Colors.alpha.white8,
  },
  buddyImage: {
    width: 48,
    height: 48,
  },
});
