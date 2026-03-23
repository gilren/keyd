export type Key = string | { t: string; h: string } | { type: string };

export type Layout = {
	qmk_keyboard: string;
	layout_name: string;
};

export type KeyboardConfig = {
	layout: Layout;
	layers: Record<string, Key[][]>;
};
