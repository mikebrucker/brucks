import type * as blucks from "brucks/blucks";
import type * as style from "brucks/style";
import type * as ui from "brucks/ui";
import { AccordionDemo } from "@/components/modules/playground/demos/accordionDemo";
import { AccordionGroupDemo } from "@/components/modules/playground/demos/accordionGroupDemo";
import { AlertDialogDemo } from "@/components/modules/playground/demos/alertDialogDemo";
import { AppIconDemo } from "@/components/modules/playground/demos/appIconDemo";
import { BackStackDemo } from "@/components/modules/playground/demos/backStackDemo";
import { ButtonDemo } from "@/components/modules/playground/demos/buttonDemo";
import { CheckboxDemo } from "@/components/modules/playground/demos/checkboxDemo";
import { ChipDemo } from "@/components/modules/playground/demos/chipDemo";
import { CollapsibleDemo } from "@/components/modules/playground/demos/collapsibleDemo";
import { DrawerDemo } from "@/components/modules/playground/demos/drawerDemo";
import { FabDemo } from "@/components/modules/playground/demos/fabDemo";
import { FooterDemo } from "@/components/modules/playground/demos/footerDemo";
import { FormDemo } from "@/components/modules/playground/demos/formDemo";
import { HeaderDemo } from "@/components/modules/playground/demos/headerDemo";
import { HomeCardDemo } from "@/components/modules/playground/demos/homeCardDemo";
import { InputDemo } from "@/components/modules/playground/demos/inputDemo";
import { LabelsDemo } from "@/components/modules/playground/demos/labelsDemo";
import { LoaderDemo } from "@/components/modules/playground/demos/loaderDemo";
import { ModalDemo } from "@/components/modules/playground/demos/modalDemo";
import { NoteDemo } from "@/components/modules/playground/demos/noteDemo";
import { PopoverDemo } from "@/components/modules/playground/demos/popoverDemo";
import { ProgressDemo } from "@/components/modules/playground/demos/progressDemo";
import { RadioGroupDemo } from "@/components/modules/playground/demos/radioGroupDemo";
import { ScrollAreaDemo } from "@/components/modules/playground/demos/scrollAreaDemo";
import { ScrollToTopFabDemo } from "@/components/modules/playground/demos/scrollToTopFabDemo";
import { SelectDemo } from "@/components/modules/playground/demos/selectDemo";
import { SeparatorDemo } from "@/components/modules/playground/demos/separatorDemo";
import { SliderDemo } from "@/components/modules/playground/demos/sliderDemo";
import { SortableListDemo } from "@/components/modules/playground/demos/sortableListDemo";
import { SwitchDemo } from "@/components/modules/playground/demos/switchDemo";
import { TabsDemo } from "@/components/modules/playground/demos/tabsDemo";
import { TextareaDemo } from "@/components/modules/playground/demos/textareaDemo";
import { ToastDemo } from "@/components/modules/playground/demos/toastDemo";
import { ToggleDemo } from "@/components/modules/playground/demos/toggleDemo";
import { ToggleGroupDemo } from "@/components/modules/playground/demos/toggleGroupDemo";
import { TooltipDemo } from "@/components/modules/playground/demos/tooltipDemo";

/** The menu's groups, in menu order. A demo's id is its page's path after the locale, e.g. `/en/slider`. */
export const demoGroups = [
  {
    id: "buttons",
    demos: [
      { id: "button", name: "Button", Demo: ButtonDemo },
      { id: "fab", name: "Fab", Demo: FabDemo },
      { id: "toggle", name: "Toggle", Demo: ToggleDemo },
      { id: "toggle-group", name: "ToggleGroup", Demo: ToggleGroupDemo },
    ],
  },
  {
    id: "forms",
    demos: [
      { id: "form", name: "Form", Demo: FormDemo },
      { id: "input", name: "Input", Demo: InputDemo },
      { id: "textarea", name: "Textarea", Demo: TextareaDemo },
      { id: "select", name: "Select", Demo: SelectDemo },
      { id: "checkbox", name: "Checkbox", Demo: CheckboxDemo },
      { id: "radio-group", name: "RadioGroup", Demo: RadioGroupDemo },
      { id: "switch", name: "Switch", Demo: SwitchDemo },
      { id: "slider", name: "Slider", Demo: SliderDemo },
    ],
  },
  {
    id: "display",
    demos: [
      { id: "note", name: "Note", Demo: NoteDemo },
      { id: "chip", name: "Chip", Demo: ChipDemo },
      { id: "app-icon", name: "AppIcon", Demo: AppIconDemo },
      { id: "sortable-list", name: "SortableList", Demo: SortableListDemo },
      { id: "toast", name: "Toast", Demo: ToastDemo },
      { id: "progress", name: "Progress", Demo: ProgressDemo },
    ],
  },
  {
    id: "overlays",
    demos: [
      { id: "modal", name: "Modal", Demo: ModalDemo },
      { id: "alert-dialog", name: "AlertDialog", Demo: AlertDialogDemo },
      { id: "drawer", name: "Drawer", Demo: DrawerDemo },
      { id: "popover", name: "Popover", Demo: PopoverDemo },
      { id: "tooltip", name: "Tooltip", Demo: TooltipDemo },
    ],
  },
  {
    id: "disclosure",
    demos: [
      { id: "accordion", name: "Accordion", Demo: AccordionDemo },
      { id: "accordion-group", name: "AccordionGroup", Demo: AccordionGroupDemo },
      { id: "collapsible", name: "Collapsible", Demo: CollapsibleDemo },
      { id: "tabs", name: "Tabs", Demo: TabsDemo },
    ],
  },
  {
    id: "layout",
    demos: [
      { id: "scroll-area", name: "ScrollArea", Demo: ScrollAreaDemo },
      { id: "separator", name: "Separator", Demo: SeparatorDemo },
    ],
  },
  {
    id: "utilities",
    demos: [
      { id: "brucks-provider", name: "BrucksProvider", Demo: LabelsDemo },
      { id: "use-close-on-back", name: "useCloseOnBack", Demo: BackStackDemo },
    ],
  },
  {
    id: "blocks",
    demos: [
      { id: "header", name: "Header", Demo: HeaderDemo },
      { id: "footer", name: "Footer", Demo: FooterDemo },
      { id: "home-card", name: "HomeCard", Demo: HomeCardDemo },
      { id: "loader", name: "Loader", Demo: LoaderDemo },
      { id: "scroll-to-top-fab", name: "ScrollToTopFab", Demo: ScrollToTopFabDemo },
    ],
  },
] as const;

export type Demo = (typeof demoGroups)[number]["demos"][number];
export const demos = demoGroups.flatMap<Demo>((group) => group.demos);
export type DemoId = Demo["id"];

/**
 * Every brucks value export (types aren't keys of the module) and the card that shows it ("shell": used by the playground itself).
 * A new or removed brucks export fails the typecheck here, so no export goes without a demo.
 */
export const coverage: Record<
  keyof typeof ui | keyof typeof style | keyof typeof blucks,
  DemoId | "shell"
> = {
  Accordion: "accordion",
  AccordionGroup: "accordion-group",
  AlertDialog: "alert-dialog",
  AppLayout: "shell",
  Button: "button",
  buttonVariants: "button",
  Checkbox: "checkbox",
  Chip: "chip",
  Collapsible: "collapsible",
  Drawer: "drawer",
  Fab: "fab",
  fabVariants: "fab",
  Footer: "footer",
  Form: "form",
  FormControl: "form",
  FormField: "form",
  FormLabel: "form",
  FormMessage: "form",
  Header: "header",
  HomeCard: "home-card",
  AppIcon: "app-icon",
  Input: "input",
  inputVariants: "input",
  Loader: "loader",
  Modal: "modal",
  useModalCloseIcon: "modal",
  Note: "note",
  Popover: "popover",
  PopoverClose: "popover",
  Progress: "progress",
  RadioGroup: "radio-group",
  RadioGroupItem: "radio-group",
  ScrollArea: "scroll-area",
  ScrollBar: "scroll-area",
  ScrollToTopFab: "scroll-to-top-fab",
  Select: "select",
  Separator: "separator",
  SettingsPickerModal: "shell",
  SettingsRow: "shell",
  SettingsSection: "shell",
  SettingsSwatchButton: "shell",
  Slider: "slider",
  SortableList: "sortable-list",
  SortableListRow: "sortable-list",
  Switch: "switch",
  Tabs: "tabs",
  TabsContent: "tabs",
  TabsList: "tabs",
  TabsTrigger: "tabs",
  Textarea: "textarea",
  textareaVariants: "textarea",
  Toast: "toast",
  Toggle: "toggle",
  toggleVariants: "toggle",
  ToggleGroup: "toggle-group",
  ToggleGroupItem: "toggle-group",
  Tooltip: "tooltip",
  closeTopmost: "use-close-on-back",
  useCloseOnBack: "use-close-on-back",
  useDisclosure: "shell",
  useScrollAncestor: "scroll-to-top-fab",
  defaultLabels: "brucks-provider",
  BrucksProvider: "brucks-provider",
  useBrucksLabels: "brucks-provider",
  Accents: "shell",
  accents: "shell",
  applyAccent: "shell",
  applyHighContrast: "shell",
  applyMenuSide: "shell",
  applyRounded: "shell",
  applyTheme: "shell",
  applyZoom: "shell",
  darkSchemeQuery: "shell",
  defaultStyle: "shell",
  RoundedCorners: "shell",
  roundedCornerVars: "shell",
  roundedCorners: "shell",
  RoundedTargets: "shell",
  readStoredStyle: "shell",
  Themes: "shell",
  Zooms: "shell",
  chip: "chip",
  keyboardButton: "use-close-on-back",
  navSelected: "shell",
  toggleOn: "shell",
  Sides: "drawer",
  sides: "shell",
  cn: "button",
  isKeyOf: "shell",
};
