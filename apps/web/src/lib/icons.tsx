import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  forwardRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
  type SVGProps,
} from "react";

import _Activity01Icon from "@hugeicons-pro/core-stroke-rounded/Activity01Icon";
import _AlarmClockIcon from "@hugeicons-pro/core-stroke-rounded/AlarmClockIcon";
import _AlarmClockOffIcon from "@hugeicons-pro/core-stroke-rounded/AlarmClockOffIcon";
import _AlertCircleIcon from "@hugeicons-pro/core-stroke-rounded/AlertCircleIcon";
import _AppWindowIcon from "@hugeicons-pro/core-stroke-rounded/AppWindowIcon";
import _ArchiveIcon from "@hugeicons-pro/core-stroke-rounded/ArchiveIcon";
import _ArchiveXIcon from "@hugeicons-pro/core-stroke-rounded/ArchiveXIcon";
import _ArrowDown02Icon from "@hugeicons-pro/core-stroke-rounded/ArrowDown02Icon";
import _ArrowExpand01Icon from "@hugeicons-pro/core-stroke-rounded/ArrowExpand01Icon";
import _ArrowLeft02Icon from "@hugeicons-pro/core-stroke-rounded/ArrowLeft02Icon";
import _ArrowLeftRightIcon from "@hugeicons-pro/core-stroke-rounded/ArrowLeftRightIcon";
import _ArrowRight02Icon from "@hugeicons-pro/core-stroke-rounded/ArrowRight02Icon";
import _ArrowShrink02Icon from "@hugeicons-pro/core-stroke-rounded/ArrowShrink02Icon";
import _ArrowTurnBackwardIcon from "@hugeicons-pro/core-stroke-rounded/ArrowTurnBackwardIcon";
import _ArrowTurnForwardIcon from "@hugeicons-pro/core-stroke-rounded/ArrowTurnForwardIcon";
import _ArrowUp02Icon from "@hugeicons-pro/core-stroke-rounded/ArrowUp02Icon";
import _ArrowUpDownIcon from "@hugeicons-pro/core-stroke-rounded/ArrowUpDownIcon";
import _ArrowUpLeft02Icon from "@hugeicons-pro/core-stroke-rounded/ArrowUpLeft02Icon";
import _ArrowUpRight02Icon from "@hugeicons-pro/core-stroke-rounded/ArrowUpRight02Icon";
import _AtSignIcon from "@hugeicons-pro/core-stroke-rounded/AtSignIcon";
import _AudioLinesIcon from "@hugeicons-pro/core-stroke-rounded/AudioLinesIcon";
import _BatteryIcon from "@hugeicons-pro/core-stroke-rounded/BatteryIcon";
import _BlocksIcon from "@hugeicons-pro/core-stroke-rounded/BlocksIcon";
import _Bookmark01Icon from "@hugeicons-pro/core-stroke-rounded/Bookmark01Icon";
import _BookMarkedIcon from "@hugeicons-pro/core-stroke-rounded/BookMarkedIcon";
import _BookOpen01Icon from "@hugeicons-pro/core-stroke-rounded/BookOpen01Icon";
import _BotIcon from "@hugeicons-pro/core-stroke-rounded/BotIcon";
import _BoxIcon from "@hugeicons-pro/core-stroke-rounded/BoxIcon";
import _BrainIcon from "@hugeicons-pro/core-stroke-rounded/BrainIcon";
import _Bug01Icon from "@hugeicons-pro/core-stroke-rounded/Bug01Icon";
import _BuildingIcon from "@hugeicons-pro/core-stroke-rounded/BuildingIcon";
import _CableIcon from "@hugeicons-pro/core-stroke-rounded/CableIcon";
import _Calendar01Icon from "@hugeicons-pro/core-stroke-rounded/Calendar01Icon";
import _CalendarArrowDownIcon from "@hugeicons-pro/core-stroke-rounded/CalendarArrowDownIcon";
import _CalendarArrowUpIcon from "@hugeicons-pro/core-stroke-rounded/CalendarArrowUpIcon";
import _CalendarClockIcon from "@hugeicons-pro/core-stroke-rounded/CalendarClockIcon";
import _Camera01Icon from "@hugeicons-pro/core-stroke-rounded/Camera01Icon";
import _ChartNoAxesColumnIcon from "@hugeicons-pro/core-stroke-rounded/ChartNoAxesColumnIcon";
import _CheckCheckIcon from "@hugeicons-pro/core-stroke-rounded/CheckCheckIcon";
import _CheckIcon from "@hugeicons-pro/core-stroke-rounded/CheckIcon";
import _CheckmarkCircle02Icon from "@hugeicons-pro/core-stroke-rounded/CheckmarkCircle02Icon";
import _ChevronDownIcon from "@hugeicons-pro/core-stroke-rounded/ChevronDownIcon";
import _ChevronLeftIcon from "@hugeicons-pro/core-stroke-rounded/ChevronLeftIcon";
import _ChevronRightIcon from "@hugeicons-pro/core-stroke-rounded/ChevronRightIcon";
import _ChevronsDownUpIcon from "@hugeicons-pro/core-stroke-rounded/ChevronsDownUpIcon";
import _ChevronsLeftRightEllipsisIcon from "@hugeicons-pro/core-stroke-rounded/ChevronsLeftRightEllipsisIcon";
import _ChevronUpIcon from "@hugeicons-pro/core-stroke-rounded/ChevronUpIcon";
import _CircleArrowUp02Icon from "@hugeicons-pro/core-stroke-rounded/CircleArrowUp02Icon";
import _CircleCheckIcon from "@hugeicons-pro/core-stroke-rounded/CircleCheckIcon";
import _CircleDashedIcon from "@hugeicons-pro/core-stroke-rounded/CircleDashedIcon";
import _CircleDotDashedIcon from "@hugeicons-pro/core-stroke-rounded/CircleDotDashedIcon";
import _CircleDotIcon from "@hugeicons-pro/core-stroke-rounded/CircleDotIcon";
import _CircleIcon from "@hugeicons-pro/core-stroke-rounded/CircleIcon";
import _CircleSlashIcon from "@hugeicons-pro/core-stroke-rounded/CircleSlashIcon";
import _CircleXIcon from "@hugeicons-pro/core-stroke-rounded/CircleXIcon";
import _ClipboardCopyIcon from "@hugeicons-pro/core-stroke-rounded/ClipboardCopyIcon";
import _Clock01Icon from "@hugeicons-pro/core-stroke-rounded/Clock01Icon";
import _ClockAlertIcon from "@hugeicons-pro/core-stroke-rounded/ClockAlertIcon";
import _CloudDownloadIcon from "@hugeicons-pro/core-stroke-rounded/CloudDownloadIcon";
import _CloudIcon from "@hugeicons-pro/core-stroke-rounded/CloudIcon";
import _CloudOffIcon from "@hugeicons-pro/core-stroke-rounded/CloudOffIcon";
import _CloudUploadIcon from "@hugeicons-pro/core-stroke-rounded/CloudUploadIcon";
import _CodeIcon from "@hugeicons-pro/core-stroke-rounded/CodeIcon";
import _CodeXmlIcon from "@hugeicons-pro/core-stroke-rounded/CodeXmlIcon";
import _CopyIcon from "@hugeicons-pro/core-stroke-rounded/CopyIcon";
import _CornerLeftUpIcon from "@hugeicons-pro/core-stroke-rounded/CornerLeftUpIcon";
import _CornerUpRightIcon from "@hugeicons-pro/core-stroke-rounded/CornerUpRightIcon";
import _CpuIcon from "@hugeicons-pro/core-stroke-rounded/CpuIcon";
import _DatabaseIcon from "@hugeicons-pro/core-stroke-rounded/DatabaseIcon";
import _Delete02Icon from "@hugeicons-pro/core-stroke-rounded/Delete02Icon";
import _Download01Icon from "@hugeicons-pro/core-stroke-rounded/Download01Icon";
import _EllipsisIcon from "@hugeicons-pro/core-stroke-rounded/EllipsisIcon";
import _EraserIcon from "@hugeicons-pro/core-stroke-rounded/EraserIcon";
import _ExternalLinkIcon from "@hugeicons-pro/core-stroke-rounded/ExternalLinkIcon";
import _EyeIcon from "@hugeicons-pro/core-stroke-rounded/EyeIcon";
import _EyeOffIcon from "@hugeicons-pro/core-stroke-rounded/EyeOffIcon";
import _File01Icon from "@hugeicons-pro/core-stroke-rounded/File01Icon";
import _FileBracesIcon from "@hugeicons-pro/core-stroke-rounded/FileBracesIcon";
import _FileCodeIcon from "@hugeicons-pro/core-stroke-rounded/FileCodeIcon";
import _FileDiffIcon from "@hugeicons-pro/core-stroke-rounded/FileDiffIcon";
import _Files01Icon from "@hugeicons-pro/core-stroke-rounded/Files01Icon";
import _FileSearchIcon from "@hugeicons-pro/core-stroke-rounded/FileSearchIcon";
import _FileSpreadsheetIcon from "@hugeicons-pro/core-stroke-rounded/FileSpreadsheetIcon";
import _FileTextIcon from "@hugeicons-pro/core-stroke-rounded/FileTextIcon";
import _Film01Icon from "@hugeicons-pro/core-stroke-rounded/Film01Icon";
import _FingerprintPatternIcon from "@hugeicons-pro/core-stroke-rounded/FingerprintPatternIcon";
import _FlaskConicalIcon from "@hugeicons-pro/core-stroke-rounded/FlaskConicalIcon";
import _FlaskConicalOffIcon from "@hugeicons-pro/core-stroke-rounded/FlaskConicalOffIcon";
import _Folder01Icon from "@hugeicons-pro/core-stroke-rounded/Folder01Icon";
import _FolderClosedIcon from "@hugeicons-pro/core-stroke-rounded/FolderClosedIcon";
import _FolderCodeIcon from "@hugeicons-pro/core-stroke-rounded/FolderCodeIcon";
import _FolderGit2Icon from "@hugeicons-pro/core-stroke-rounded/FolderGit2Icon";
import _FolderGitIcon from "@hugeicons-pro/core-stroke-rounded/FolderGitIcon";
import _FolderOpenIcon from "@hugeicons-pro/core-stroke-rounded/FolderOpenIcon";
import _FolderPlusIcon from "@hugeicons-pro/core-stroke-rounded/FolderPlusIcon";
import _FolderSearchIcon from "@hugeicons-pro/core-stroke-rounded/FolderSearchIcon";
import _FolderTreeIcon from "@hugeicons-pro/core-stroke-rounded/FolderTreeIcon";
import _FolderXIcon from "@hugeicons-pro/core-stroke-rounded/FolderXIcon";
import _FoldVerticalIcon from "@hugeicons-pro/core-stroke-rounded/FoldVerticalIcon";
import _FullScreenIcon from "@hugeicons-pro/core-stroke-rounded/FullScreenIcon";
import _GaugeIcon from "@hugeicons-pro/core-stroke-rounded/GaugeIcon";
import _GiftIcon from "@hugeicons-pro/core-stroke-rounded/GiftIcon";
import _GitBranchIcon from "@hugeicons-pro/core-stroke-rounded/GitBranchIcon";
import _GitBranchPlusIcon from "@hugeicons-pro/core-stroke-rounded/GitBranchPlusIcon";
import _GitCommitHorizontalIcon from "@hugeicons-pro/core-stroke-rounded/GitCommitHorizontalIcon";
import _GitCommitIcon from "@hugeicons-pro/core-stroke-rounded/GitCommitIcon";
import _GitForkIcon from "@hugeicons-pro/core-stroke-rounded/GitForkIcon";
import _GitMergeIcon from "@hugeicons-pro/core-stroke-rounded/GitMergeIcon";
import _GitPullRequestArrowIcon from "@hugeicons-pro/core-stroke-rounded/GitPullRequestArrowIcon";
import _GitPullRequestClosedIcon from "@hugeicons-pro/core-stroke-rounded/GitPullRequestClosedIcon";
import _GitPullRequestDraftIcon from "@hugeicons-pro/core-stroke-rounded/GitPullRequestDraftIcon";
import _Globe02Icon from "@hugeicons-pro/core-stroke-rounded/Globe02Icon";
import _GlobeIcon from "@hugeicons-pro/core-stroke-rounded/GlobeIcon";
import _GripVerticalIcon from "@hugeicons-pro/core-stroke-rounded/GripVerticalIcon";
import _HammerIcon from "@hugeicons-pro/core-stroke-rounded/HammerIcon";
import _HardDriveIcon from "@hugeicons-pro/core-stroke-rounded/HardDriveIcon";
import _HashIcon from "@hugeicons-pro/core-stroke-rounded/HashIcon";
import _HeadphonesIcon from "@hugeicons-pro/core-stroke-rounded/HeadphonesIcon";
import _HelpCircleIcon from "@hugeicons-pro/core-stroke-rounded/HelpCircleIcon";
import _HistoryIcon from "@hugeicons-pro/core-stroke-rounded/HistoryIcon";
import _Home01Icon from "@hugeicons-pro/core-stroke-rounded/Home01Icon";
import _HourglassIcon from "@hugeicons-pro/core-stroke-rounded/HourglassIcon";
import _Image01Icon from "@hugeicons-pro/core-stroke-rounded/Image01Icon";
import _InboxIcon from "@hugeicons-pro/core-stroke-rounded/InboxIcon";
import _InfoIcon from "@hugeicons-pro/core-stroke-rounded/InfoIcon";
import _KeyboardIcon from "@hugeicons-pro/core-stroke-rounded/KeyboardIcon";
import _KeyRoundIcon from "@hugeicons-pro/core-stroke-rounded/KeyRoundIcon";
import _LanguagesIcon from "@hugeicons-pro/core-stroke-rounded/LanguagesIcon";
import _LaptopIcon from "@hugeicons-pro/core-stroke-rounded/LaptopIcon";
import _Layers01Icon from "@hugeicons-pro/core-stroke-rounded/Layers01Icon";
import _Layout2ColumnIcon from "@hugeicons-pro/core-stroke-rounded/Layout2ColumnIcon";
import _LayoutGridIcon from "@hugeicons-pro/core-stroke-rounded/LayoutGridIcon";
import _LightbulbIcon from "@hugeicons-pro/core-stroke-rounded/LightbulbIcon";
import _Link02Icon from "@hugeicons-pro/core-stroke-rounded/Link02Icon";
import _LinkIcon from "@hugeicons-pro/core-stroke-rounded/LinkIcon";
import _ListChecksIcon from "@hugeicons-pro/core-stroke-rounded/ListChecksIcon";
import _ListFilterIcon from "@hugeicons-pro/core-stroke-rounded/ListFilterIcon";
import _ListPlusIcon from "@hugeicons-pro/core-stroke-rounded/ListPlusIcon";
import _ListTodoIcon from "@hugeicons-pro/core-stroke-rounded/ListTodoIcon";
import _ListTreeIcon from "@hugeicons-pro/core-stroke-rounded/ListTreeIcon";
import _LoaderCircleIcon from "@hugeicons-pro/core-stroke-rounded/LoaderCircleIcon";
import _LockIcon from "@hugeicons-pro/core-stroke-rounded/LockIcon";
import _LockOpenIcon from "@hugeicons-pro/core-stroke-rounded/LockOpenIcon";
import _LogInIcon from "@hugeicons-pro/core-stroke-rounded/LogInIcon";
import _Mail01Icon from "@hugeicons-pro/core-stroke-rounded/Mail01Icon";
import _MailOpenIcon from "@hugeicons-pro/core-stroke-rounded/MailOpenIcon";
import _MemoryStickIcon from "@hugeicons-pro/core-stroke-rounded/MemoryStickIcon";
import _MenuSquareIcon from "@hugeicons-pro/core-stroke-rounded/MenuSquareIcon";
import _MessageCircleIcon from "@hugeicons-pro/core-stroke-rounded/MessageCircleIcon";
import _MessageCircleQuestionMarkIcon from "@hugeicons-pro/core-stroke-rounded/MessageCircleQuestionMarkIcon";
import _MessageSquareDashedIcon from "@hugeicons-pro/core-stroke-rounded/MessageSquareDashedIcon";
import _MessageSquareIcon from "@hugeicons-pro/core-stroke-rounded/MessageSquareIcon";
import _MessageSquareOffIcon from "@hugeicons-pro/core-stroke-rounded/MessageSquareOffIcon";
import _MessageSquarePlusIcon from "@hugeicons-pro/core-stroke-rounded/MessageSquarePlusIcon";
import _MessageSquareTextIcon from "@hugeicons-pro/core-stroke-rounded/MessageSquareTextIcon";
import _MessageSquareWarningIcon from "@hugeicons-pro/core-stroke-rounded/MessageSquareWarningIcon";
import _MessagesSquareIcon from "@hugeicons-pro/core-stroke-rounded/MessagesSquareIcon";
import _Mic01Icon from "@hugeicons-pro/core-stroke-rounded/Mic01Icon";
import _MicOff01Icon from "@hugeicons-pro/core-stroke-rounded/MicOff01Icon";
import _MinusIcon from "@hugeicons-pro/core-stroke-rounded/MinusIcon";
import _MonitorIcon from "@hugeicons-pro/core-stroke-rounded/MonitorIcon";
import _MonitorSmartphoneIcon from "@hugeicons-pro/core-stroke-rounded/MonitorSmartphoneIcon";
import _MonitorUpIcon from "@hugeicons-pro/core-stroke-rounded/MonitorUpIcon";
import _MoonIcon from "@hugeicons-pro/core-stroke-rounded/MoonIcon";
import _MoreHorizontalIcon from "@hugeicons-pro/core-stroke-rounded/MoreHorizontalIcon";
import _MoreVerticalIcon from "@hugeicons-pro/core-stroke-rounded/MoreVerticalIcon";
import _MousePointer01Icon from "@hugeicons-pro/core-stroke-rounded/MousePointer01Icon";
import _MousePointerClickIcon from "@hugeicons-pro/core-stroke-rounded/MousePointerClickIcon";
import _MoveUpRightIcon from "@hugeicons-pro/core-stroke-rounded/MoveUpRightIcon";
import _NetworkIcon from "@hugeicons-pro/core-stroke-rounded/NetworkIcon";
import _OctagonAlertIcon from "@hugeicons-pro/core-stroke-rounded/OctagonAlertIcon";
import _OctagonXIcon from "@hugeicons-pro/core-stroke-rounded/OctagonXIcon";
import _PackageIcon from "@hugeicons-pro/core-stroke-rounded/PackageIcon";
import _PackageOpenIcon from "@hugeicons-pro/core-stroke-rounded/PackageOpenIcon";
import _PackagePlusIcon from "@hugeicons-pro/core-stroke-rounded/PackagePlusIcon";
import _PaintbrushIcon from "@hugeicons-pro/core-stroke-rounded/PaintbrushIcon";
import _PaletteIcon from "@hugeicons-pro/core-stroke-rounded/PaletteIcon";
import _PanelBottomIcon from "@hugeicons-pro/core-stroke-rounded/PanelBottomIcon";
import _PanelLeftCloseIcon from "@hugeicons-pro/core-stroke-rounded/PanelLeftCloseIcon";
import _PanelLeftIcon from "@hugeicons-pro/core-stroke-rounded/PanelLeftIcon";
import _PanelRightIcon from "@hugeicons-pro/core-stroke-rounded/PanelRightIcon";
import _PanelsTopLeftIcon from "@hugeicons-pro/core-stroke-rounded/PanelsTopLeftIcon";
import _PaperclipIcon from "@hugeicons-pro/core-stroke-rounded/PaperclipIcon";
import _PauseIcon from "@hugeicons-pro/core-stroke-rounded/PauseIcon";
import _PencilIcon from "@hugeicons-pro/core-stroke-rounded/PencilIcon";
import _PenLineIcon from "@hugeicons-pro/core-stroke-rounded/PenLineIcon";
import _PictureInPictureOnIcon from "@hugeicons-pro/core-stroke-rounded/PictureInPictureOnIcon";
import _PilcrowIcon from "@hugeicons-pro/core-stroke-rounded/PilcrowIcon";
import _PinIcon from "@hugeicons-pro/core-stroke-rounded/PinIcon";
import _PinOffIcon from "@hugeicons-pro/core-stroke-rounded/PinOffIcon";
import _PlayIcon from "@hugeicons-pro/core-stroke-rounded/PlayIcon";
import _Plug02Icon from "@hugeicons-pro/core-stroke-rounded/Plug02Icon";
import _PlugIcon from "@hugeicons-pro/core-stroke-rounded/PlugIcon";
import _PlusIcon from "@hugeicons-pro/core-stroke-rounded/PlusIcon";
import _PowerIcon from "@hugeicons-pro/core-stroke-rounded/PowerIcon";
import _Presentation01Icon from "@hugeicons-pro/core-stroke-rounded/Presentation01Icon";
import _QrCodeIcon from "@hugeicons-pro/core-stroke-rounded/QrCodeIcon";
import _QuoteIcon from "@hugeicons-pro/core-stroke-rounded/QuoteIcon";
import _RadioTowerIcon from "@hugeicons-pro/core-stroke-rounded/RadioTowerIcon";
import _Refresh01Icon from "@hugeicons-pro/core-stroke-rounded/Refresh01Icon";
import _RefreshCwIcon from "@hugeicons-pro/core-stroke-rounded/RefreshCwIcon";
import _ReplyIcon from "@hugeicons-pro/core-stroke-rounded/ReplyIcon";
import _Route01Icon from "@hugeicons-pro/core-stroke-rounded/Route01Icon";
import _Rows3Icon from "@hugeicons-pro/core-stroke-rounded/Rows3Icon";
import _ScaleIcon from "@hugeicons-pro/core-stroke-rounded/ScaleIcon";
import _ScanIcon from "@hugeicons-pro/core-stroke-rounded/ScanIcon";
import _ScrollTextIcon from "@hugeicons-pro/core-stroke-rounded/ScrollTextIcon";
import _Search01Icon from "@hugeicons-pro/core-stroke-rounded/Search01Icon";
import _SendIcon from "@hugeicons-pro/core-stroke-rounded/SendIcon";
import _ServerIcon from "@hugeicons-pro/core-stroke-rounded/ServerIcon";
import _Settings01Icon from "@hugeicons-pro/core-stroke-rounded/Settings01Icon";
import _Settings02Icon from "@hugeicons-pro/core-stroke-rounded/Settings02Icon";
import _Share01Icon from "@hugeicons-pro/core-stroke-rounded/Share01Icon";
import _Shield01Icon from "@hugeicons-pro/core-stroke-rounded/Shield01Icon";
import _ShieldCheckIcon from "@hugeicons-pro/core-stroke-rounded/ShieldCheckIcon";
import _ShieldOffIcon from "@hugeicons-pro/core-stroke-rounded/ShieldOffIcon";
import _ShieldQuestionMarkIcon from "@hugeicons-pro/core-stroke-rounded/ShieldQuestionMarkIcon";
import _ShuffleIcon from "@hugeicons-pro/core-stroke-rounded/ShuffleIcon";
import _SlidersHorizontalIcon from "@hugeicons-pro/core-stroke-rounded/SlidersHorizontalIcon";
import _SmartphoneIcon from "@hugeicons-pro/core-stroke-rounded/SmartphoneIcon";
import _SmilePlusIcon from "@hugeicons-pro/core-stroke-rounded/SmilePlusIcon";
import _ShipWheelIcon from "@hugeicons-pro/core-stroke-rounded/ShipWheelIcon";
import _SquareArrowDownLeftIcon from "@hugeicons-pro/core-stroke-rounded/SquareArrowDownLeftIcon";
import _SquareArrowOutUpRightIcon from "@hugeicons-pro/core-stroke-rounded/SquareArrowOutUpRightIcon";
import _SquareDashedIcon from "@hugeicons-pro/core-stroke-rounded/SquareDashedIcon";
import _SquareIcon from "@hugeicons-pro/core-stroke-rounded/SquareIcon";
import _SquarePenIcon from "@hugeicons-pro/core-stroke-rounded/SquarePenIcon";
import _SquareSplitHorizontalIcon from "@hugeicons-pro/core-stroke-rounded/SquareSplitHorizontalIcon";
import _SquareSplitVerticalIcon from "@hugeicons-pro/core-stroke-rounded/SquareSplitVerticalIcon";
import _SquareTerminalIcon from "@hugeicons-pro/core-stroke-rounded/SquareTerminalIcon";
import _StarIcon from "@hugeicons-pro/core-stroke-rounded/StarIcon";
import _StopCircleIcon from "@hugeicons-pro/core-stroke-rounded/StopCircleIcon";
import _Sun01Icon from "@hugeicons-pro/core-stroke-rounded/Sun01Icon";
import _Table02Icon from "@hugeicons-pro/core-stroke-rounded/Table02Icon";
import _Tablet01Icon from "@hugeicons-pro/core-stroke-rounded/Tablet01Icon";
import _Tag01Icon from "@hugeicons-pro/core-stroke-rounded/Tag01Icon";
import _Target01Icon from "@hugeicons-pro/core-stroke-rounded/Target01Icon";
import _TerminalIcon from "@hugeicons-pro/core-stroke-rounded/TerminalIcon";
import _TextIcon from "@hugeicons-pro/core-stroke-rounded/TextIcon";
import _TextSearchIcon from "@hugeicons-pro/core-stroke-rounded/TextSearchIcon";
import _TextWrapIcon from "@hugeicons-pro/core-stroke-rounded/TextWrapIcon";
import _Ticket01Icon from "@hugeicons-pro/core-stroke-rounded/Ticket01Icon";
import _Timer01Icon from "@hugeicons-pro/core-stroke-rounded/Timer01Icon";
import _TrendingDownIcon from "@hugeicons-pro/core-stroke-rounded/TrendingDownIcon";
import _TrendingUpIcon from "@hugeicons-pro/core-stroke-rounded/TrendingUpIcon";
import _TriangleAlertIcon from "@hugeicons-pro/core-stroke-rounded/TriangleAlertIcon";
import _TypeIcon from "@hugeicons-pro/core-stroke-rounded/TypeIcon";
import _Undo02Icon from "@hugeicons-pro/core-stroke-rounded/Undo02Icon";
import _UnfoldMoreIcon from "@hugeicons-pro/core-stroke-rounded/UnfoldMoreIcon";
import _UnfoldVerticalIcon from "@hugeicons-pro/core-stroke-rounded/UnfoldVerticalIcon";
import _UngroupIcon from "@hugeicons-pro/core-stroke-rounded/UngroupIcon";
import _Unlink02Icon from "@hugeicons-pro/core-stroke-rounded/Unlink02Icon";
import _UnplugIcon from "@hugeicons-pro/core-stroke-rounded/UnplugIcon";
import _Upload01Icon from "@hugeicons-pro/core-stroke-rounded/Upload01Icon";
import _UserCheck01Icon from "@hugeicons-pro/core-stroke-rounded/UserCheck01Icon";
import _UserIcon from "@hugeicons-pro/core-stroke-rounded/UserIcon";
import _UserLock01Icon from "@hugeicons-pro/core-stroke-rounded/UserLock01Icon";
import _UserPlusIcon from "@hugeicons-pro/core-stroke-rounded/UserPlusIcon";
import _UserRoundIcon from "@hugeicons-pro/core-stroke-rounded/UserRoundIcon";
import _UserRoundXIcon from "@hugeicons-pro/core-stroke-rounded/UserRoundXIcon";
import _UsersIcon from "@hugeicons-pro/core-stroke-rounded/UsersIcon";
import _UserWarning01Icon from "@hugeicons-pro/core-stroke-rounded/UserWarning01Icon";
import _VolumeHighIcon from "@hugeicons-pro/core-stroke-rounded/VolumeHighIcon";
import _VolumeOffIcon from "@hugeicons-pro/core-stroke-rounded/VolumeOffIcon";
import _VolumeXIcon from "@hugeicons-pro/core-stroke-rounded/VolumeXIcon";
import _WifiOff01Icon from "@hugeicons-pro/core-stroke-rounded/WifiOff01Icon";
import _WorkflowIcon from "@hugeicons-pro/core-stroke-rounded/WorkflowIcon";
import _Wrench01Icon from "@hugeicons-pro/core-stroke-rounded/Wrench01Icon";
import _XIcon from "@hugeicons-pro/core-stroke-rounded/XIcon";
import _ZapIcon from "@hugeicons-pro/core-stroke-rounded/ZapIcon";

export interface AppIconProps extends SVGProps<SVGSVGElement> {
  size?: string | number | undefined;
  absoluteStrokeWidth?: boolean | undefined;
}
export type AppIcon = ForwardRefExoticComponent<AppIconProps & RefAttributes<SVGSVGElement>>;

export function createHugeicon(icon: IconSvgElement, displayName?: string): AppIcon {
  const Icon = forwardRef<SVGSVGElement, AppIconProps>(function Hugeicon(
    { strokeWidth, size, absoluteStrokeWidth, ...rest },
    ref,
  ) {
    const parsedStrokeWidth = typeof strokeWidth === "string" ? Number(strokeWidth) : strokeWidth;
    return (
      <HugeiconsIcon
        ref={ref}
        icon={icon}
        {...(size !== undefined ? { size } : {})}
        {...(parsedStrokeWidth !== undefined && Number.isFinite(parsedStrokeWidth)
          ? { strokeWidth: parsedStrokeWidth }
          : {})}
        {...(absoluteStrokeWidth !== undefined ? { absoluteStrokeWidth } : {})}
        {...rest}
      />
    );
  });
  if (displayName) Icon.displayName = displayName;
  return Icon;
}

export const ActivityIcon = createHugeicon(_Activity01Icon, "ActivityIcon");
export const AlarmClockIcon = createHugeicon(_AlarmClockIcon, "AlarmClockIcon");
export const AlarmClockOffIcon = createHugeicon(_AlarmClockOffIcon, "AlarmClockOffIcon");
export const AlertTriangleIcon = createHugeicon(_TriangleAlertIcon, "AlertTriangleIcon");
export const AppWindowIcon = createHugeicon(_AppWindowIcon, "AppWindowIcon");
export const ArchiveIcon = createHugeicon(_ArchiveIcon, "ArchiveIcon");
export const ArchiveXIcon = createHugeicon(_ArchiveXIcon, "ArchiveXIcon");
export const ArrowDownIcon = createHugeicon(_ArrowDown02Icon, "ArrowDownIcon");
export const ArrowDownUpIcon = createHugeicon(_ArrowUpDownIcon, "ArrowDownUpIcon");
export const ArrowLeftIcon = createHugeicon(_ArrowLeft02Icon, "ArrowLeftIcon");
export const ArrowRightIcon = createHugeicon(_ArrowRight02Icon, "ArrowRightIcon");
export const ArrowRightLeftIcon = createHugeicon(_ArrowLeftRightIcon, "ArrowRightLeftIcon");
export const ArrowUpCircleIcon = createHugeicon(_CircleArrowUp02Icon, "ArrowUpCircleIcon");
export const ArrowUpDownIcon = createHugeicon(_ArrowUpDownIcon, "ArrowUpDownIcon");
export const ArrowUpIcon = createHugeicon(_ArrowUp02Icon, "ArrowUpIcon");
export const ArrowUpLeftIcon = createHugeicon(_ArrowUpLeft02Icon, "ArrowUpLeftIcon");
export const ArrowUpRightIcon = createHugeicon(_ArrowUpRight02Icon, "ArrowUpRightIcon");
export const AtSignIcon = createHugeicon(_AtSignIcon, "AtSignIcon");
export const AudioLinesIcon = createHugeicon(_AudioLinesIcon, "AudioLinesIcon");
export const BatteryIcon = createHugeicon(_BatteryIcon, "BatteryIcon");
export const BlocksIcon = createHugeicon(_BlocksIcon, "BlocksIcon");
export const BookMarkedIcon = createHugeicon(_BookMarkedIcon, "BookMarkedIcon");
export const BookOpenIcon = createHugeicon(_BookOpen01Icon, "BookOpenIcon");
export const BookmarkIcon = createHugeicon(_Bookmark01Icon, "BookmarkIcon");
export const BotIcon = createHugeicon(_BotIcon, "BotIcon");
export const BoxIcon = createHugeicon(_BoxIcon, "BoxIcon");
export const BrainIcon = createHugeicon(_BrainIcon, "BrainIcon");
export const BugIcon = createHugeicon(_Bug01Icon, "BugIcon");
export const BuildingIcon = createHugeicon(_BuildingIcon, "BuildingIcon");
export const CableIcon = createHugeicon(_CableIcon, "CableIcon");
export const CalendarArrowDownIcon = createHugeicon(
  _CalendarArrowDownIcon,
  "CalendarArrowDownIcon",
);
export const CalendarArrowUpIcon = createHugeicon(_CalendarArrowUpIcon, "CalendarArrowUpIcon");
export const CalendarClockIcon = createHugeicon(_CalendarClockIcon, "CalendarClockIcon");
export const CalendarIcon = createHugeicon(_Calendar01Icon, "CalendarIcon");
export const CameraIcon = createHugeicon(_Camera01Icon, "CameraIcon");
export const ChartNoAxesColumnIcon = createHugeicon(
  _ChartNoAxesColumnIcon,
  "ChartNoAxesColumnIcon",
);
export const CheckCheckIcon = createHugeicon(_CheckCheckIcon, "CheckCheckIcon");
export const CheckCircle2Icon = createHugeicon(_CheckmarkCircle02Icon, "CheckCircle2Icon");
export const CheckIcon = createHugeicon(_CheckIcon, "CheckIcon");
export const ChevronDownIcon = createHugeicon(_ChevronDownIcon, "ChevronDownIcon");
export const ChevronLeftIcon = createHugeicon(_ChevronLeftIcon, "ChevronLeftIcon");
export const ChevronRightIcon = createHugeicon(_ChevronRightIcon, "ChevronRightIcon");
export const ChevronUpIcon = createHugeicon(_ChevronUpIcon, "ChevronUpIcon");
export const ChevronsDownUpIcon = createHugeicon(_ChevronsDownUpIcon, "ChevronsDownUpIcon");
export const ChevronsLeftRightEllipsisIcon = createHugeicon(
  _ChevronsLeftRightEllipsisIcon,
  "ChevronsLeftRightEllipsisIcon",
);
export const ChevronsUpDownIcon = createHugeicon(_UnfoldMoreIcon, "ChevronsUpDownIcon");
export const CircleAlertIcon = createHugeicon(_AlertCircleIcon, "CircleAlertIcon");
export const CircleArrowUpIcon = createHugeicon(_CircleArrowUp02Icon, "CircleArrowUpIcon");
export const CircleCheckIcon = createHugeicon(_CircleCheckIcon, "CircleCheckIcon");
export const CircleDashedIcon = createHugeicon(_CircleDashedIcon, "CircleDashedIcon");
export const CircleDotDashedIcon = createHugeicon(_CircleDotDashedIcon, "CircleDotDashedIcon");
export const CircleDotIcon = createHugeicon(_CircleDotIcon, "CircleDotIcon");
export const CircleHelpIcon = createHugeicon(_HelpCircleIcon, "CircleHelpIcon");
export const CircleIcon = createHugeicon(_CircleIcon, "CircleIcon");
export const CircleSlashIcon = createHugeicon(_CircleSlashIcon, "CircleSlashIcon");
export const CircleStopIcon = createHugeicon(_StopCircleIcon, "CircleStopIcon");
export const CircleXIcon = createHugeicon(_CircleXIcon, "CircleXIcon");
export const ClipboardCopyIcon = createHugeicon(_ClipboardCopyIcon, "ClipboardCopyIcon");
export const Clock3Icon = createHugeicon(_Clock01Icon, "Clock3Icon");
export const ClockAlertIcon = createHugeicon(_ClockAlertIcon, "ClockAlertIcon");
export const ClockIcon = createHugeicon(_Clock01Icon, "ClockIcon");
export const CloudDownloadIcon = createHugeicon(_CloudDownloadIcon, "CloudDownloadIcon");
export const CloudIcon = createHugeicon(_CloudIcon, "CloudIcon");
export const CloudOffIcon = createHugeicon(_CloudOffIcon, "CloudOffIcon");
export const CloudUploadIcon = createHugeicon(_CloudUploadIcon, "CloudUploadIcon");
export const Code2Icon = createHugeicon(_CodeIcon, "Code2Icon");
export const CodeIcon = createHugeicon(_CodeIcon, "CodeIcon");
export const CodeXmlIcon = createHugeicon(_CodeXmlIcon, "CodeXmlIcon");
export const Columns2Icon = createHugeicon(_Layout2ColumnIcon, "Columns2Icon");
export const CopyIcon = createHugeicon(_CopyIcon, "CopyIcon");
export const CornerLeftUpIcon = createHugeicon(_CornerLeftUpIcon, "CornerLeftUpIcon");
export const CornerUpRightIcon = createHugeicon(_CornerUpRightIcon, "CornerUpRightIcon");
export const CpuIcon = createHugeicon(_CpuIcon, "CpuIcon");
export const DatabaseIcon = createHugeicon(_DatabaseIcon, "DatabaseIcon");
export const DownloadIcon = createHugeicon(_Download01Icon, "DownloadIcon");
export const EllipsisIcon = createHugeicon(_EllipsisIcon, "EllipsisIcon");
export const EraserIcon = createHugeicon(_EraserIcon, "EraserIcon");
export const ExternalLinkIcon = createHugeicon(_ExternalLinkIcon, "ExternalLinkIcon");
export const EyeIcon = createHugeicon(_EyeIcon, "EyeIcon");
export const EyeOffIcon = createHugeicon(_EyeOffIcon, "EyeOffIcon");
export const FileCode2Icon = createHugeicon(_FileCodeIcon, "FileCode2Icon");
export const FileDiffIcon = createHugeicon(_FileDiffIcon, "FileDiffIcon");
export const FileIcon = createHugeicon(_File01Icon, "FileIcon");
export const FileJsonIcon = createHugeicon(_FileBracesIcon, "FileJsonIcon");
export const FileSearchIcon = createHugeicon(_FileSearchIcon, "FileSearchIcon");
export const FileSpreadsheetIcon = createHugeicon(_FileSpreadsheetIcon, "FileSpreadsheetIcon");
export const FileTextIcon = createHugeicon(_FileTextIcon, "FileTextIcon");
export const FilesIcon = createHugeicon(_Files01Icon, "FilesIcon");
export const FilmIcon = createHugeicon(_Film01Icon, "FilmIcon");
export const FingerprintPatternIcon = createHugeicon(
  _FingerprintPatternIcon,
  "FingerprintPatternIcon",
);
export const FlaskConicalIcon = createHugeicon(_FlaskConicalIcon, "FlaskConicalIcon");
export const FlaskConicalOffIcon = createHugeicon(_FlaskConicalOffIcon, "FlaskConicalOffIcon");
export const FoldVerticalIcon = createHugeicon(_FoldVerticalIcon, "FoldVerticalIcon");
export const FolderClosedIcon = createHugeicon(_FolderClosedIcon, "FolderClosedIcon");
export const FolderCodeIcon = createHugeicon(_FolderCodeIcon, "FolderCodeIcon");
export const FolderGit2Icon = createHugeicon(_FolderGit2Icon, "FolderGit2Icon");
export const FolderGitIcon = createHugeicon(_FolderGitIcon, "FolderGitIcon");
export const FolderIcon = createHugeicon(_Folder01Icon, "FolderIcon");
export const FolderOpenIcon = createHugeicon(_FolderOpenIcon, "FolderOpenIcon");
export const FolderPlusIcon = createHugeicon(_FolderPlusIcon, "FolderPlusIcon");
export const FolderSearchIcon = createHugeicon(_FolderSearchIcon, "FolderSearchIcon");
export const FolderTreeIcon = createHugeicon(_FolderTreeIcon, "FolderTreeIcon");
export const FolderXIcon = createHugeicon(_FolderXIcon, "FolderXIcon");
export const GaugeIcon = createHugeicon(_GaugeIcon, "GaugeIcon");
export const GitBranchIcon = createHugeicon(_GitBranchIcon, "GitBranchIcon");
export const GitBranchPlusIcon = createHugeicon(_GitBranchPlusIcon, "GitBranchPlusIcon");
export const GitCommitHorizontalIcon = createHugeicon(
  _GitCommitHorizontalIcon,
  "GitCommitHorizontalIcon",
);
export const GitCommitIcon = createHugeicon(_GitCommitIcon, "GitCommitIcon");
export const GitForkIcon = createHugeicon(_GitForkIcon, "GitForkIcon");
export const GitMergeIcon = createHugeicon(_GitMergeIcon, "GitMergeIcon");
export const GitPullRequestArrowIcon = createHugeicon(
  _GitPullRequestArrowIcon,
  "GitPullRequestArrowIcon",
);
export const GitPullRequestClosedIcon = createHugeicon(
  _GitPullRequestClosedIcon,
  "GitPullRequestClosedIcon",
);
export const GitPullRequestDraftIcon = createHugeicon(
  _GitPullRequestDraftIcon,
  "GitPullRequestDraftIcon",
);
export const Globe2Icon = createHugeicon(_Globe02Icon, "Globe2Icon");
export const GlobeIcon = createHugeicon(_GlobeIcon, "GlobeIcon");
export const GripVerticalIcon = createHugeicon(_GripVerticalIcon, "GripVerticalIcon");
export const HammerIcon = createHugeicon(_HammerIcon, "HammerIcon");
export const HardDriveIcon = createHugeicon(_HardDriveIcon, "HardDriveIcon");
export const HashIcon = createHugeicon(_HashIcon, "HashIcon");
export const HeadphonesIcon = createHugeicon(_HeadphonesIcon, "HeadphonesIcon");
export const HistoryIcon = createHugeicon(_HistoryIcon, "HistoryIcon");
export const HomeIcon = createHugeicon(_Home01Icon, "HomeIcon");
export const HourglassIcon = createHugeicon(_HourglassIcon, "HourglassIcon");
export const ImageIcon = createHugeicon(_Image01Icon, "ImageIcon");
export const InboxIcon = createHugeicon(_InboxIcon, "InboxIcon");
export const InfoIcon = createHugeicon(_InfoIcon, "InfoIcon");
export const KeyRoundIcon = createHugeicon(_KeyRoundIcon, "KeyRoundIcon");
export const KeyboardIcon = createHugeicon(_KeyboardIcon, "KeyboardIcon");
export const LanguagesIcon = createHugeicon(_LanguagesIcon, "LanguagesIcon");
export const LaptopIcon = createHugeicon(_LaptopIcon, "LaptopIcon");
export const LayersIcon = createHugeicon(_Layers01Icon, "LayersIcon");
export const LayoutGridIcon = createHugeicon(_LayoutGridIcon, "LayoutGridIcon");
export const LightbulbIcon = createHugeicon(_LightbulbIcon, "LightbulbIcon");
export const Link2Icon = createHugeicon(_Link02Icon, "Link2Icon");
export const Link2OffIcon = createHugeicon(_Unlink02Icon, "Link2OffIcon");
export const LinkIcon = createHugeicon(_LinkIcon, "LinkIcon");
export const ListChecksIcon = createHugeicon(_ListChecksIcon, "ListChecksIcon");
export const ListFilterIcon = createHugeicon(_ListFilterIcon, "ListFilterIcon");
export const ListPlusIcon = createHugeicon(_ListPlusIcon, "ListPlusIcon");
export const ListTodoIcon = createHugeicon(_ListTodoIcon, "ListTodoIcon");
export const ListTreeIcon = createHugeicon(_ListTreeIcon, "ListTreeIcon");
export const LoaderCircleIcon = createHugeicon(_LoaderCircleIcon, "LoaderCircleIcon");
export const LockIcon = createHugeicon(_LockIcon, "LockIcon");
export const LockOpenIcon = createHugeicon(_LockOpenIcon, "LockOpenIcon");
export const LogInIcon = createHugeicon(_LogInIcon, "LogInIcon");
export const MailIcon = createHugeicon(_Mail01Icon, "MailIcon");
export const MailOpenIcon = createHugeicon(_MailOpenIcon, "MailOpenIcon");
export const Maximize2Icon = createHugeicon(_ArrowExpand01Icon, "Maximize2Icon");
export const MaximizeIcon = createHugeicon(_FullScreenIcon, "MaximizeIcon");
export const MemoryStickIcon = createHugeicon(_MemoryStickIcon, "MemoryStickIcon");
export const MessageCircleIcon = createHugeicon(_MessageCircleIcon, "MessageCircleIcon");
export const MessageCircleQuestionIcon = createHugeicon(
  _MessageCircleQuestionMarkIcon,
  "MessageCircleQuestionIcon",
);
export const MessageSquareDashedIcon = createHugeicon(
  _MessageSquareDashedIcon,
  "MessageSquareDashedIcon",
);
export const MessageSquareIcon = createHugeicon(_MessageSquareIcon, "MessageSquareIcon");
export const MessageSquareOffIcon = createHugeicon(_MessageSquareOffIcon, "MessageSquareOffIcon");
export const MessageSquarePlusIcon = createHugeicon(
  _MessageSquarePlusIcon,
  "MessageSquarePlusIcon",
);
export const MessageSquareTextIcon = createHugeicon(
  _MessageSquareTextIcon,
  "MessageSquareTextIcon",
);
export const MessageSquareWarningIcon = createHugeicon(
  _MessageSquareWarningIcon,
  "MessageSquareWarningIcon",
);
export const MessagesSquareIcon = createHugeicon(_MessagesSquareIcon, "MessagesSquareIcon");
export const MicIcon = createHugeicon(_Mic01Icon, "MicIcon");
export const MicOffIcon = createHugeicon(_MicOff01Icon, "MicOffIcon");
export const Minimize2Icon = createHugeicon(_ArrowShrink02Icon, "Minimize2Icon");
export const MinusIcon = createHugeicon(_MinusIcon, "MinusIcon");
export const MonitorIcon = createHugeicon(_MonitorIcon, "MonitorIcon");
export const MonitorSmartphoneIcon = createHugeicon(
  _MonitorSmartphoneIcon,
  "MonitorSmartphoneIcon",
);
export const MonitorUpIcon = createHugeicon(_MonitorUpIcon, "MonitorUpIcon");
export const MoonIcon = createHugeicon(_MoonIcon, "MoonIcon");
export const MoreHorizontalIcon = createHugeicon(_MoreHorizontalIcon, "MoreHorizontalIcon");
export const MoreVerticalIcon = createHugeicon(_MoreVerticalIcon, "MoreVerticalIcon");
export const MousePointer2Icon = createHugeicon(_MousePointer01Icon, "MousePointer2Icon");
export const MousePointerClickIcon = createHugeicon(
  _MousePointerClickIcon,
  "MousePointerClickIcon",
);
export const MoveUpRightIcon = createHugeicon(_MoveUpRightIcon, "MoveUpRightIcon");
export const OctagonAlertIcon = createHugeicon(_OctagonAlertIcon, "OctagonAlertIcon");
export const OctagonXIcon = createHugeicon(_OctagonXIcon, "OctagonXIcon");
export const PackageIcon = createHugeicon(_PackageIcon, "PackageIcon");
export const PackageOpenIcon = createHugeicon(_PackageOpenIcon, "PackageOpenIcon");
export const PackagePlusIcon = createHugeicon(_PackagePlusIcon, "PackagePlusIcon");
export const PaintbrushIcon = createHugeicon(_PaintbrushIcon, "PaintbrushIcon");
export const PaletteIcon = createHugeicon(_PaletteIcon, "PaletteIcon");
export const PanelBottomIcon = createHugeicon(_PanelBottomIcon, "PanelBottomIcon");
export const PanelLeftCloseIcon = createHugeicon(_PanelLeftCloseIcon, "PanelLeftCloseIcon");
export const PanelLeftIcon = createHugeicon(_PanelLeftIcon, "PanelLeftIcon");
export const PanelRightIcon = createHugeicon(_PanelRightIcon, "PanelRightIcon");
export const PanelsTopLeftIcon = createHugeicon(_PanelsTopLeftIcon, "PanelsTopLeftIcon");
export const PaperclipIcon = createHugeicon(_PaperclipIcon, "PaperclipIcon");
export const PauseIcon = createHugeicon(_PauseIcon, "PauseIcon");
export const PenLineIcon = createHugeicon(_PenLineIcon, "PenLineIcon");
export const PencilIcon = createHugeicon(_PencilIcon, "PencilIcon");
export const PictureInPicture2Icon = createHugeicon(
  _PictureInPictureOnIcon,
  "PictureInPicture2Icon",
);
export const PilcrowIcon = createHugeicon(_PilcrowIcon, "PilcrowIcon");
export const PinIcon = createHugeicon(_PinIcon, "PinIcon");
export const PinOffIcon = createHugeicon(_PinOffIcon, "PinOffIcon");
export const PlayIcon = createHugeicon(_PlayIcon, "PlayIcon");
export const Plug2Icon = createHugeicon(_Plug02Icon, "Plug2Icon");
export const PlugIcon = createHugeicon(_PlugIcon, "PlugIcon");
export const PlusIcon = createHugeicon(_PlusIcon, "PlusIcon");
export const PowerIcon = createHugeicon(_PowerIcon, "PowerIcon");
export const PresentationIcon = createHugeicon(_Presentation01Icon, "PresentationIcon");
export const QrCodeIcon = createHugeicon(_QrCodeIcon, "QrCodeIcon");
export const QuoteIcon = createHugeicon(_QuoteIcon, "QuoteIcon");
export const RadioTowerIcon = createHugeicon(_RadioTowerIcon, "RadioTowerIcon");
export const Redo2Icon = createHugeicon(_ArrowTurnForwardIcon, "Redo2Icon");
export const RefreshCwIcon = createHugeicon(_RefreshCwIcon, "RefreshCwIcon");
export const ReplyIcon = createHugeicon(_ReplyIcon, "ReplyIcon");
export const RotateCcwIcon = createHugeicon(_Undo02Icon, "RotateCcwIcon");
export const RotateCwIcon = createHugeicon(_Refresh01Icon, "RotateCwIcon");
export const RouteIcon = createHugeicon(_Route01Icon, "RouteIcon");
export const Rows3Icon = createHugeicon(_Rows3Icon, "Rows3Icon");
export const ScaleIcon = createHugeicon(_ScaleIcon, "ScaleIcon");
export const ScanIcon = createHugeicon(_ScanIcon, "ScanIcon");
export const ScrollTextIcon = createHugeicon(_ScrollTextIcon, "ScrollTextIcon");
export const SearchIcon = createHugeicon(_Search01Icon, "SearchIcon");
export const SendIcon = createHugeicon(_SendIcon, "SendIcon");
export const ServerIcon = createHugeicon(_ServerIcon, "ServerIcon");
export const Settings2Icon = createHugeicon(_Settings02Icon, "Settings2Icon");
export const SettingsIcon = createHugeicon(_Settings01Icon, "SettingsIcon");
export const ShareIcon = createHugeicon(_Share01Icon, "ShareIcon");
export const ShieldCheckIcon = createHugeicon(_ShieldCheckIcon, "ShieldCheckIcon");
export const ShieldIcon = createHugeicon(_Shield01Icon, "ShieldIcon");
export const ShieldOffIcon = createHugeicon(_ShieldOffIcon, "ShieldOffIcon");
export const ShieldQuestionIcon = createHugeicon(_ShieldQuestionMarkIcon, "ShieldQuestionIcon");
export const ShipWheelIcon = createHugeicon(_ShipWheelIcon, "ShipWheelIcon");
export const ShuffleIcon = createHugeicon(_ShuffleIcon, "ShuffleIcon");
export const SlidersHorizontalIcon = createHugeicon(
  _SlidersHorizontalIcon,
  "SlidersHorizontalIcon",
);
export const SmartphoneIcon = createHugeicon(_SmartphoneIcon, "SmartphoneIcon");
export const SmilePlusIcon = createHugeicon(_SmilePlusIcon, "SmilePlusIcon");
export const SquareArrowDownLeftIcon = createHugeicon(
  _SquareArrowDownLeftIcon,
  "SquareArrowDownLeftIcon",
);
export const SquareArrowOutUpRightIcon = createHugeicon(
  _SquareArrowOutUpRightIcon,
  "SquareArrowOutUpRightIcon",
);
export const SquareDashedIcon = createHugeicon(_SquareDashedIcon, "SquareDashedIcon");
export const SquareIcon = createHugeicon(_SquareIcon, "SquareIcon");
export const SquareMenuIcon = createHugeicon(_MenuSquareIcon, "SquareMenuIcon");
export const SquarePenIcon = createHugeicon(_SquarePenIcon, "SquarePenIcon");
export const SquareSplitHorizontalIcon = createHugeicon(
  _SquareSplitHorizontalIcon,
  "SquareSplitHorizontalIcon",
);
export const SquareSplitVerticalIcon = createHugeicon(
  _SquareSplitVerticalIcon,
  "SquareSplitVerticalIcon",
);
export const StarIcon = createHugeicon(_StarIcon, "StarIcon");
export const SunIcon = createHugeicon(_Sun01Icon, "SunIcon");
export const Table2Icon = createHugeicon(_Table02Icon, "Table2Icon");
export const TabletIcon = createHugeicon(_Tablet01Icon, "TabletIcon");
export const TagIcon = createHugeicon(_Tag01Icon, "TagIcon");
export const TargetIcon = createHugeicon(_Target01Icon, "TargetIcon");
export const TerminalIcon = createHugeicon(_TerminalIcon, "TerminalIcon");
export const TerminalSquareIcon = createHugeicon(_SquareTerminalIcon, "TerminalSquareIcon");
export const TextIcon = createHugeicon(_TextIcon, "TextIcon");
export const TextSearchIcon = createHugeicon(_TextSearchIcon, "TextSearchIcon");
export const TextWrapIcon = createHugeicon(_TextWrapIcon, "TextWrapIcon");
export const TicketIcon = createHugeicon(_Ticket01Icon, "TicketIcon");
export const TimerIcon = createHugeicon(_Timer01Icon, "TimerIcon");
export const Trash2Icon = createHugeicon(_Delete02Icon, "Trash2Icon");
export const TrendingDownIcon = createHugeicon(_TrendingDownIcon, "TrendingDownIcon");
export const TrendingUpIcon = createHugeicon(_TrendingUpIcon, "TrendingUpIcon");
export const TriangleAlertIcon = createHugeicon(_TriangleAlertIcon, "TriangleAlertIcon");
export const TypeIcon = createHugeicon(_TypeIcon, "TypeIcon");
export const Undo2Icon = createHugeicon(_ArrowTurnBackwardIcon, "Undo2Icon");
export const UnfoldVerticalIcon = createHugeicon(_UnfoldVerticalIcon, "UnfoldVerticalIcon");
export const UngroupIcon = createHugeicon(_UngroupIcon, "UngroupIcon");
export const Unlink2Icon = createHugeicon(_Unlink02Icon, "Unlink2Icon");
export const UnplugIcon = createHugeicon(_UnplugIcon, "UnplugIcon");
export const UploadIcon = createHugeicon(_Upload01Icon, "UploadIcon");
export const UserCheckIcon = createHugeicon(_UserCheck01Icon, "UserCheckIcon");
export const UserExclamationIcon = createHugeicon(_UserWarning01Icon, "UserExclamationIcon");
export const UserIcon = createHugeicon(_UserIcon, "UserIcon");
export const UserLockIcon = createHugeicon(_UserLock01Icon, "UserLockIcon");
export const UserPlusIcon = createHugeicon(_UserPlusIcon, "UserPlusIcon");
export const UserRoundIcon = createHugeicon(_UserRoundIcon, "UserRoundIcon");
export const UserRoundXIcon = createHugeicon(_UserRoundXIcon, "UserRoundXIcon");
export const UsersIcon = createHugeicon(_UsersIcon, "UsersIcon");
export const Volume2Icon = createHugeicon(_VolumeHighIcon, "Volume2Icon");
export const VolumeOffIcon = createHugeicon(_VolumeOffIcon, "VolumeOffIcon");
export const VolumeXIcon = createHugeicon(_VolumeXIcon, "VolumeXIcon");
export const WifiOffIcon = createHugeicon(_WifiOff01Icon, "WifiOffIcon");
export const WorkflowIcon = createHugeicon(_WorkflowIcon, "WorkflowIcon");
export const WrapTextIcon = createHugeicon(_TextWrapIcon, "WrapTextIcon");
export const WrenchIcon = createHugeicon(_Wrench01Icon, "WrenchIcon");
export const XCircleIcon = createHugeicon(_CircleXIcon, "XCircleIcon");
export const XIcon = createHugeicon(_XIcon, "XIcon");
export const ZapIcon = createHugeicon(_ZapIcon, "ZapIcon");
export const GiftIcon = createHugeicon(_GiftIcon, "GiftIcon");
export const NetworkIcon = createHugeicon(_NetworkIcon, "NetworkIcon");

// Non-"Icon"-suffixed lucide aliases used by upstream components
export const Check = CheckIcon;
export const ChevronDown = ChevronDownIcon;
export const CircleAlert = CircleAlertIcon;
export const MoreVertical = MoreVerticalIcon;
export const MousePointer2 = MousePointer2Icon;
export const X = XIcon;
