import { ContentCard, ScreenShell, palette } from "@/components/screen-shell";
import { lessons } from "@/data/lessons";
import { useLessonProgress } from "@/state/lesson-progress";
import { StyleSheet, Text, View } from "react-native";

export default function ProfileScreen() {
  const { completedCount, passedQuizCount, storageReady, storageError } = useLessonProgress();

  return (
    <ScreenShell eyebrow="YOUR SPACE" title="Your learning, your way." description="Your account, learning activity, and personal settings will come together here.">
      <ContentCard label="ACCOUNT" title="Guest foundation" description="Sign-in is not connected in this build. Your existing website account and data have not been changed or linked to this app." tone="dark" />
      <View style={styles.progressCard}>
        <Text style={styles.label}>ON-DEVICE LEARNING</Text>
        <Text style={styles.number}>{completedCount} of {lessons.length}</Text>
        <Text style={styles.heading}>Lessons completed</Text>
        <Text style={styles.body}>{passedQuizCount} quick checks passed</Text>
        <Text style={styles.note}>
          {storageError
            ? "Device storage is unavailable. Progress may not persist."
            : storageReady
              ? "Saved on this device only. No XP or cloud sync is active."
              : "Loading saved progress…"}
        </Text>
      </View>
      <ContentCard label="PERSONAL SETTINGS" title="Make the app yours." description="Theme, accessibility, and learning preferences will be added with their real settings behavior—not as decorative controls." />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  progressCard: { backgroundColor: palette.surface, borderColor: palette.line, borderWidth: 1, borderRadius: 17, padding: 17, gap: 6 },
  label: { color: palette.blue, fontSize: 9, fontWeight: "900", letterSpacing: 1 },
  number: { color: palette.ink, fontSize: 30, fontWeight: "900" },
  heading: { color: palette.ink, fontSize: 15, fontWeight: "800" },
  body: { color: palette.muted, fontSize: 12 },
  note: { color: palette.muted, fontSize: 11, lineHeight: 17, paddingTop: 5 },
});
