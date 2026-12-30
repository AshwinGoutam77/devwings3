import {
  Accessibility, Activity, Archive, BadgeCheck, Ban, Bell, BookOpen, Bot, Boxes, Brain, Briefcase, Bug, Building2, CalendarClock, Camera, ChartColumn, CircleHelp,
  ClipboardCheck, Clock, Cloud, Code2, Compass, Cpu, CreditCard, Database, Eye, Factory, FileText, Filter, Flag, FlaskConical, Gauge, GitBranch, Globe, GraduationCap,
  Handshake, HeartPulse, Image as ImageIcon, Languages, Layers, LayoutDashboard, LayoutGrid, LifeBuoy, Lightbulb, Link2, ListChecks, Lock, Mail, Map as MapIcon, Megaphone, MessageCircle,
  MonitorSmartphone, MousePointerClick, Package, Palette, PenTool, Phone, Plug, Puzzle, Receipt, RefreshCw, Rocket, Route, Scale, Search, ServerCog, Settings, Share2,
  ShieldCheck, ShoppingCart, SlidersHorizontal, Smartphone, Sparkles, Star, Store, Tag, Target, TrendingUp, Truck, Undo2, UserCheck, Users, Video, Wallet, Wrench, Workflow, Zap,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "../art/icons";

/* First match wins, so narrow words come before wide ones. A word is matched from its start: "try" must not match "industry". */
const RULES: [RegExp, LucideIcon][] = [
  [/engagement model/i, Handshake],
  [/about devwings/i, Building2],
  [/services overview|all services|all industries/i, LayoutGrid],
  [/agenc(y|ies) and studios/i, Users],
  [/live preview/i, Eye],
  [/media handling/i, ImageIcon],
  [/strapi|headless/i, Plug],
  [/research/i, Search],
  [/clean up/i, Archive],
  [/healthcare|clinic|patient|care provider|caregiver/i, HeartPulse],
  [/education|learning|student|school|college|course|teach|training/i, GraduationCap],
  [/travel|transport|logistic|deliver(y|ies) (route|partner)|shipping|fleet|supply/i, Truck],
  [/industrial|manufactur|factory/i, Factory],
  [/enterprise|real estate|corporate|company/i, Building2],
  [/abandon|avoid|stop|reject|turn down|refus/i, Ban],
  [/undo|roll ?back|restore|return/i, Undo2],
  [/seo|search|discover|find|keyword|audit/i, Search],
  [/shop|store|ecommerce|cart|woocommerce|catalog/i, ShoppingCart],
  [/marketplace|seller|vendor|franchise/i, Store],
  [/mobile|app\b|apps\b|ios|android|phone|react native/i, Smartphone],
  [/website|web app|web and|webflow|framer|wordpress|landing|front.?end|react|next\.js/i, MonitorSmartphone],
  [/agent|assistant|chatbot|bot\b/i, Bot],
  [/\bai\b|llm|rag\b|language model|predict|python|machine/i, Brain],
  [/video|film|footage|animation/i, Video],
  [/photo|camera|image/i, Camera],
  [/social|share|channel/i, Share2],
  [/\bads?\b|advertis|campaign|promot|market/i, Megaphone],
  [/conversion|enquir|click|form\b|sign.?up|landing/i, MousePointerClick],
  [/dashboard|report|figures|number|analytic|metric|measure|kpi/i, ChartColumn],
  [/automat|workflow|process|approval/i, Workflow],
  [/integrat|connect|api\b|apis\b|plugin|extension/i, Plug],
  [/portal|account|login|role|permission|access/i, UserCheck],
  [/secur|protect|safe|trust|privacy|confiden|complian/i, ShieldCheck],
  [/password|secret|private|lock/i, Lock],
  [/data|database|content model|structured|record|migration|move/i, Database],
  [/pric|cost|budget|invest|fees?\b|money|spend|pay in|save/i, Wallet],
  [/payment|checkout|billing|subscription|card/i, CreditCard],
  [/invoice|quote|contract|proposal|agreement/i, Receipt],
  [/legacy|moderni|old |replace|rebuild|redesign|refresh|update|upgrade/i, RefreshCw],
  [/recover|rescue|fix|repair|maintenance|debt/i, Wrench],
  [/support|aftercare|stay|help|warranty/i, LifeBuoy],
  [/mvp|launch|release|go live|start|first version|pilot|publish/i, Rocket],
  [/test(s|ed|ing)?\b|experiment|trial|try\b|prototype|proof/i, FlaskConical],
  [/design|figma|screen|interface|ux/i, PenTool],
  [/brand|logo|colou?r|identity|style/i, Palette],
  [/engineer|developer|code|software|laravel|node|build|develop/i, Code2],
  [/architect|structure|foundation|platform|system|component/i, Layers],
  [/speed|performance|fast|slow|load/i, Gauge],
  [/server|hosting|infrastructure|environment/i, ServerCog],
  [/cloud|deploy/i, Cloud],
  [/team|people|staff|colleague|hire|hiring|user|customer|client|who /i, Users],
  [/partner|handover|relationship|together/i, Handshake],
  [/scope|requirement|checklist|list|check|review|assess|approve/i, ClipboardCheck],
  [/plan|roadmap|path|route|journey|stage|step/i, Route],
  [/time|week|month|day|deadline|hour|minute/i, Clock],
  [/schedule|booking|appointment|calendar|date/i, CalendarClock],
  [/question|ask|why|know/i, CircleHelp],
  [/talk|conversation|message|call|say|feedback|comment|language/i, MessageCircle],
  [/email|newsletter/i, Mail],
  [/write|writing|content|copy|document|note|page|article|brief|guide/i, FileText],
  [/grow|scale|increase|improve|optimi/i, TrendingUp],
  [/goal|target|focus|priorit|outcome|result|success/i, Target],
  [/watch|monitor|alert|warn|error/i, Bell],
  [/see|show|visible|look|view/i, Eye],
  [/global|country|abroad|world|international|distance|where/i, Globe],
  [/product|inventory|stock|order/i, Package],
  [/tool|technology|stack|setting/i, Settings],
  [/decide|decision|choose|compare|honest|fair/i, Scale],
  [/idea|think|believe|learn/i, Lightbulb],
  [/work|project|portfolio|case/i, Briefcase],
  [/quality|standard|promise|testimonial/i, BadgeCheck],
];

const STARTS = RULES.map(([re, icon]) => [new RegExp(`\\b(?:${re.source})`, "i"), icon] as const);

const SPARE: LucideIcon[] = [
  Sparkles, Compass, Puzzle, LayoutGrid, Boxes, Star, Flag, Zap, Link2, SlidersHorizontal, Activity, ListChecks, GitBranch, LayoutDashboard, BookOpen, Tag, Filter, MapIcon, Cpu,
  Archive, Languages, ImageIcon, Bug, Accessibility, Phone,
];

/** One fitting line icon per title. No icon repeats inside a section. */
export function pickIcons(items: { title: string; text?: string }[]): LucideIcon[] {
  const used = new Set<LucideIcon>();
  return items.map(({ title, text = "" }) => {
    const find = (s: string) => STARTS.find(([re, icon]) => !used.has(icon) && re.test(s))?.[1];
    const icon = find(title) ?? find(text) ?? SPARE.find((i) => !used.has(i))!;
    used.add(icon);
    return icon;
  });
}

/** The same icon by name, for use inside a drawing. The lines are kept in art/icons.ts. */
export const iconName = (icon: LucideIcon) => icon.displayName as IconName;
