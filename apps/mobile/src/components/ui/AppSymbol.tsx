import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react-native";
import CircleDotIcon from "@hugeicons-pro/core-stroke-rounded/CircleDotIcon";
import FileDiffIcon from "@hugeicons-pro/core-stroke-rounded/FileDiffIcon";
import GitBranchIcon from "@hugeicons-pro/core-stroke-rounded/GitBranchIcon";
import GitCommitHorizontalIcon from "@hugeicons-pro/core-stroke-rounded/GitCommitHorizontalIcon";
import GitMergeIcon from "@hugeicons-pro/core-stroke-rounded/GitMergeIcon";
import GitPullRequestArrowIcon from "@hugeicons-pro/core-stroke-rounded/GitPullRequestArrowIcon";
import GitPullRequestClosedIcon from "@hugeicons-pro/core-stroke-rounded/GitPullRequestClosedIcon";
import GitPullRequestDraftIcon from "@hugeicons-pro/core-stroke-rounded/GitPullRequestDraftIcon";
import BotIcon from "@hugeicons-pro/core-stroke-rounded/BotIcon";
import UserWarning01Icon from "@hugeicons-pro/core-stroke-rounded/UserWarning01Icon";
import type { SFSymbol } from "expo-symbols";
import { SymbolView as ExpoSymbolView } from "expo-symbols";
import { View } from "react-native";
import { withUniwind } from "uniwind";
import type { AppSymbolViewProps } from "./AppSymbol.android";

export type { SFSymbol } from "expo-symbols";
export type { AppSymbolName, AppSymbolViewProps } from "./AppSymbol.android";

const CUSTOM_ICONS: Record<string, IconSvgElement> = {
  "file.diff": FileDiffIcon,
  "arrow.triangle.pull": GitPullRequestArrowIcon,
  "arrow.triangle.merge": GitMergeIcon,
  "arrow.triangle.branch": GitBranchIcon,
  "arrow.branch": GitBranchIcon,
  "git.pull-request.closed": GitPullRequestClosedIcon,
  "git.pull-request.draft": GitPullRequestDraftIcon,
  "git.commit": GitCommitHorizontalIcon,
  "git.issue": CircleDotIcon,
  robot: BotIcon,
  "user.exclamation": UserWarning01Icon,
};

function AppSymbolView(props: AppSymbolViewProps) {
  const name = typeof props.name === "string" ? props.name : props.name.ios;
  const customIcon = CUSTOM_ICONS[name];
  if (customIcon) {
    const icon = (
      <HugeiconsIcon
        accessibilityLabel={props.accessibilityLabel}
        color={typeof props.tintColor === "string" ? props.tintColor : undefined}
        icon={customIcon}
        size={props.size}
        strokeWidth={1.75}
        testID={props.testID}
      />
    );
    return props.style ? <View style={props.style}>{icon}</View> : icon;
  }

  return <ExpoSymbolView {...props} name={name as SFSymbol} />;
}

export const SymbolView = withUniwind(AppSymbolView);
