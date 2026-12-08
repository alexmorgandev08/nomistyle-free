import {
  Code,
  Columns2,
  Feather,
  FileDown,
  Frame,
  Group,
  Heading,
  Image,
  Images,
  LayoutPanelLeft,
  List,
  ListCollapse,
  type LucideIcon,
  Pilcrow,
  Quote,
  RectangleHorizontal,
  SeparatorHorizontal,
  Table,
  TextAlignStart,
  TextQuote
} from "lucide-react";

import { Icon } from "../../codenomi-ui/Icon";

/** Lucide icons for the supported blocks (Codenomi design system), so each block is easy to recognise. */
const ICONS: Record<string, LucideIcon> = {
  paragraph: Pilcrow,
  pullquote: TextQuote,
  code: Code,
  preformatted: TextAlignStart,
  verse: Feather,
  separator: SeparatorHorizontal,
  group: Group,
  columns: Columns2,
  "media-text": LayoutPanelLeft,
  gallery: Images,
  cover: Frame,
  file: FileDown,
  button: RectangleHorizontal,
  details: ListCollapse,
  heading: Heading,
  image: Image,
  list: List,
  quote: Quote,
  table: Table,
};

/** A block's icon, or nothing for a block without one. Decorative: pair it with a text label. */
export default function BlockIcon({ type }: { type: string }) {
  const glyph = ICONS[type];

  return glyph ? <Icon icon={glyph} /> : null;
}
