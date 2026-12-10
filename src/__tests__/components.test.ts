import { afterEach, beforeEach, describe, expect, it, mock } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import React from "react";
import type { Root } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { Provider } from "react-redux";
import type { DoaItem } from "@/lib/doa";
import type { Ayat, SuratDetail, SuratSummary } from "@/lib/equran";
import { INDONESIAN_CITY_PRESETS } from "@/lib/qiblat";
import {
  INDONESIAN_MONTHS,
  PRAYER_TIME_LABELS,
  formatLocalDateISO,
  type ShalatDay,
  type ShalatSchedule,
} from "@/lib/shalat";
import { makeStore, type AppStore } from "@/store/store";

mock.module("next/navigation", () => ({
  useRouter: () => ({
    push: () => {},
    replace: () => {},
    prefetch: () => {},
    back: () => {},
  }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}));

import DoaClient from "@/components/DoaClient";
import HomeMenuClient from "@/components/HomeMenuClient";
import JadwalSholatClient from "@/components/JadwalSholatClient";
import KiblatClient from "@/components/KiblatClient";
import PengaturanClient from "@/components/PengaturanClient";
import SuratReaderClient from "@/components/SuratReaderClient";
import { metadata as doaMetadata } from "@/app/doa/page";
import { metadata as jadwalMetadata } from "@/app/jadwal-sholat/page";
import { metadata as kiblatMetadata } from "@/app/kiblat/page";
import { metadata as pengaturanMetadata } from "@/app/pengaturan/page";
import { metadata as suratMetadata } from "@/app/surat/page";

type EventListenerFn = (event: FakeEvent) => void;

class FakeEvent {
  type: string;
  bubbles: boolean;
  cancelable: boolean;
  defaultPrevented = false;
  target: FakeElement | FakeDocument | FakeWindow | null = null;
  currentTarget: FakeElement | FakeDocument | FakeWindow | null = null;

  constructor(type: string, opts: { bubbles?: boolean; cancelable?: boolean } = {}) {
    this.type = type;
    this.bubbles = Boolean(opts.bubbles);
    this.cancelable = Boolean(opts.cancelable);
  }

  preventDefault(): void {
    this.defaultPrevented = true;
  }

  stopPropagation(): void {}
}

class FakeNode {
  nodeType: number;
  parentNode: FakeNode | null = null;
  childNodes: FakeNode[] = [];
  ownerDocument: FakeDocument | null;

  constructor(nodeType: number, ownerDocument: FakeDocument | null) {
    this.nodeType = nodeType;
    this.ownerDocument = ownerDocument;
  }

  get firstChild(): FakeNode | null {
    return this.childNodes[0] ?? null;
  }

  get nextSibling(): FakeNode | null {
    if (!this.parentNode) return null;
    const idx = this.parentNode.childNodes.indexOf(this);
    return idx >= 0 ? (this.parentNode.childNodes[idx + 1] ?? null) : null;
  }

  appendChild<T extends FakeNode>(child: T): T {
    if (child.nodeType === 11) {
      const items = [...child.childNodes];
      child.childNodes = [];
      for (const item of items) {
        this.appendChild(item);
      }
      return child;
    }
    if (child.parentNode) {
      child.parentNode.removeChild(child);
    }
    child.parentNode = this;
    this.childNodes.push(child);
    return child;
  }

  insertBefore<T extends FakeNode>(child: T, ref: FakeNode | null): T {
    if (!ref) {
      return this.appendChild(child);
    }
    if (child.nodeType === 11) {
      const items = [...child.childNodes];
      child.childNodes = [];
      for (const item of items) {
        this.insertBefore(item, ref);
      }
      return child;
    }
    if (child.parentNode) {
      child.parentNode.removeChild(child);
    }
    const idx = this.childNodes.indexOf(ref);
    child.parentNode = this;
    if (idx >= 0) {
      this.childNodes.splice(idx, 0, child);
    } else {
      this.childNodes.push(child);
    }
    return child;
  }

  removeChild<T extends FakeNode>(child: T): T {
    const idx = this.childNodes.indexOf(child);
    if (idx >= 0) {
      this.childNodes.splice(idx, 1);
      child.parentNode = null;
    }
    return child;
  }

  get textContent(): string {
    return this.childNodes.map((child) => child.textContent).join("");
  }

  set textContent(val: string) {
    this.childNodes = [];
    if (val && this.ownerDocument) {
      this.appendChild(new FakeText(val, this.ownerDocument));
    }
  }
}

class FakeText extends FakeNode {
  data: string;

  constructor(data: string, doc: FakeDocument) {
    super(3, doc);
    this.data = String(data);
  }

  get nodeValue(): string {
    return this.data;
  }

  set nodeValue(val: string) {
    this.data = String(val);
  }

  get textContent(): string {
    return this.data;
  }

  set textContent(val: string) {
    this.data = String(val);
  }
}

class FakeComment extends FakeNode {
  data: string;

  constructor(data: string, doc: FakeDocument) {
    super(8, doc);
    this.data = data;
  }

  get textContent(): string {
    return "";
  }
}

class FakeElement extends FakeNode {
  tagName: string;
  namespaceURI: string;
  attributes: Record<string, string> = {};
  style: Record<string, string> = {};
  listeners: Record<string, EventListenerFn[]> = {};
  private _value = "";
  private _checked = false;
  disabled = false;
  selected = false;
  defaultSelected = false;
  defaultValue = "";
  multiple = false;
  selectedIndex = 0;

  constructor(tag: string, doc: FakeDocument, ns = "http://www.w3.org/1999/xhtml") {
    super(1, doc);
    this.tagName = ns === "http://www.w3.org/1999/xhtml" ? tag.toUpperCase() : tag;
    this.namespaceURI = ns;
  }

  get nodeName(): string {
    return this.tagName;
  }

  get type(): string {
    if (this.tagName === "SELECT") {
      return this.multiple ? "select-multiple" : "select-one";
    }
    return this.attributes.type ?? (this.tagName === "INPUT" ? "text" : "");
  }

  set type(val: string) {
    this.attributes.type = String(val);
  }

  get value(): string {
    return this._value;
  }

  set value(val: string) {
    this._value = String(val);
    if (this.tagName === "SELECT") {
      for (const opt of this.options) {
        opt.selected = opt.value === this._value;
      }
    }
  }

  get checked(): boolean {
    return this._checked;
  }

  set checked(val: boolean) {
    this._checked = Boolean(val);
  }

  get className(): string {
    return this.attributes.class ?? "";
  }

  set className(val: string) {
    this.attributes.class = String(val);
  }

  get id(): string {
    return this.attributes.id ?? "";
  }

  set id(val: string) {
    this.attributes.id = String(val);
  }

  get options(): FakeElement[] {
    const opts: FakeElement[] = [];
    const walk = (node: FakeNode) => {
      for (const child of node.childNodes) {
        if (child instanceof FakeElement && child.tagName === "OPTION") {
          opts.push(child);
        } else {
          walk(child);
        }
      }
    };
    walk(this);
    return opts;
  }

  get length(): number {
    return this.tagName === "SELECT" ? this.options.length : 0;
  }

  setAttribute(key: string, val: string): void {
    const strVal = String(val);
    this.attributes[key] = strVal;
    if (key === "value") {
      this._value = strVal;
    }
    if (key === "disabled") {
      this.disabled = true;
    }
  }

  getAttribute(key: string): string | null {
    return this.attributes[key] ?? null;
  }

  removeAttribute(key: string): void {
    delete this.attributes[key];
    if (key === "disabled") {
      this.disabled = false;
    }
  }

  hasAttribute(key: string): boolean {
    return key in this.attributes;
  }

  addEventListener(type: string, fn: EventListenerFn): void {
    (this.listeners[type] ??= []).push(fn);
  }

  removeEventListener(type: string, fn: EventListenerFn): void {
    if (!this.listeners[type]) return;
    this.listeners[type] = this.listeners[type].filter((item) => item !== fn);
  }

  dispatchEvent(ev: FakeEvent): boolean {
    return dispatchDomEvent(this, ev);
  }

  scrollIntoView(): void {}
  focus(): void {}
  blur(): void {}

  click(): void {
    if (this.disabled) return;
    this.dispatchEvent(new FakeEvent("click", { bubbles: true, cancelable: true }));
    if (this.tagName === "BUTTON" && (this.getAttribute("type") ?? "submit") === "submit") {
      let cur: FakeNode | null = this.parentNode;
      while (cur) {
        if (cur instanceof FakeElement && cur.tagName === "FORM") {
          cur.dispatchEvent(new FakeEvent("submit", { bubbles: true, cancelable: true }));
          break;
        }
        cur = cur.parentNode;
      }
    }
  }
}

function dispatchDomEvent(targetNode: FakeElement, ev: FakeEvent): boolean {
  ev.target = targetNode;
  let cur: FakeNode | null = targetNode;
  while (cur) {
    if (cur instanceof FakeElement || cur instanceof FakeDocument) {
      ev.currentTarget = cur;
      const handlers = [...(cur.listeners[ev.type] ?? [])];
      for (const fn of handlers) {
        fn.call(cur, ev);
      }
    }
    if (!ev.bubbles) break;
    cur = cur.parentNode;
  }
  return !ev.defaultPrevented;
}

class FakeIFrame extends FakeElement {}

function createSelectProxy(el: FakeElement): FakeElement {
  return new Proxy(el, {
    get(target, prop) {
      if (typeof prop === "string" && /^\d+$/.test(prop)) {
        return target.options[Number(prop)];
      }
      const val = Reflect.get(target, prop, target) as unknown;
      return typeof val === "function" ? val.bind(target) : val;
    },
    set(target, prop, value) {
      return Reflect.set(target, prop, value, target);
    },
  });
}

class FakeDocument extends FakeNode {
  body: FakeElement;
  documentElement: FakeElement;
  defaultView: FakeWindow | null = null;
  listeners: Record<string, EventListenerFn[]> = {};
  oninput: null = null;
  onchange: null = null;

  constructor() {
    super(9, null);
    this.ownerDocument = this;
    this.documentElement = new FakeElement("html", this);
    this.body = new FakeElement("body", this);
    this.documentElement.appendChild(this.body);
  }

  createElement(tag: string): FakeElement {
    const el = new FakeElement(tag, this);
    return tag.toLowerCase() === "select" ? createSelectProxy(el) : el;
  }

  createElementNS(ns: string, tag: string): FakeElement {
    return new FakeElement(tag, this, ns);
  }

  createTextNode(text: string): FakeText {
    return new FakeText(text, this);
  }

  createComment(text: string): FakeComment {
    return new FakeComment(text, this);
  }

  createDocumentFragment(): FakeNode {
    return new FakeNode(11, this);
  }

  addEventListener(type: string, fn: EventListenerFn): void {
    (this.listeners[type] ??= []).push(fn);
  }

  removeEventListener(type: string, fn: EventListenerFn): void {
    if (!this.listeners[type]) return;
    this.listeners[type] = this.listeners[type].filter((item) => item !== fn);
  }

  dispatchEvent(ev: FakeEvent): boolean {
    ev.target = this;
    ev.currentTarget = this;
    for (const fn of [...(this.listeners[ev.type] ?? [])]) {
      fn.call(this, ev);
    }
    return !ev.defaultPrevented;
  }

  getElementById(id: string): FakeElement | null {
    return findFirst(this.body, (el) => el.id === id);
  }
}

class FakeStorage {
  private data = new Map<string, string>();

  getItem(key: string): string | null {
    return this.data.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.data.set(key, String(value));
  }

  removeItem(key: string): void {
    this.data.delete(key);
  }

  clear(): void {
    this.data.clear();
  }
}

interface FakeWindow {
  document: FakeDocument;
  location: { hash: string; href: string };
  localStorage: FakeStorage;
  addEventListener: (type: string, fn: EventListenerFn) => void;
  removeEventListener: (type: string, fn: EventListenerFn) => void;
  dispatchEvent: (ev: FakeEvent) => boolean;
  setInterval: typeof setInterval;
  clearInterval: typeof clearInterval;
  setTimeout: typeof setTimeout;
  clearTimeout: typeof clearTimeout;
  navigator: Navigator;
  Event: typeof FakeEvent;
  HTMLElement: typeof FakeElement;
  HTMLInputElement: typeof FakeElement;
  HTMLSelectElement: typeof FakeElement;
  HTMLIFrameElement: typeof FakeIFrame;
  DeviceOrientationEvent?: unknown;
}

function findAll(root: FakeNode, predicate: (el: FakeElement) => boolean): FakeElement[] {
  const results: FakeElement[] = [];
  const walk = (node: FakeNode) => {
    if (node instanceof FakeElement && predicate(node)) {
      results.push(node);
    }
    for (const child of node.childNodes) {
      walk(child);
    }
  };
  walk(root);
  return results;
}

function findFirst(root: FakeNode, predicate: (el: FakeElement) => boolean): FakeElement | null {
  return findAll(root, predicate)[0] ?? null;
}

function setControlValue(el: FakeElement, nextValue: string): void {
  const protoDescriptor = Object.getOwnPropertyDescriptor(FakeElement.prototype, "value");
  if (protoDescriptor?.set) {
    protoDescriptor.set.call(el, nextValue);
  } else {
    el.value = nextValue;
  }
  const eventName = el.tagName === "SELECT" ? "change" : "input";
  el.dispatchEvent(new FakeEvent(eventName, { bubbles: true }));
}

const originalFetch = globalThis.fetch;
const originalNavigatorDescriptor = Object.getOwnPropertyDescriptor(globalThis, "navigator");
const originalAudio = (globalThis as Record<string, unknown>).Audio;
const originalWindowDescriptor = Object.getOwnPropertyDescriptor(globalThis, "window");
const originalDocumentDescriptor = Object.getOwnPropertyDescriptor(globalThis, "document");
const originalLocalStorageDescriptor = Object.getOwnPropertyDescriptor(globalThis, "localStorage");

let activeDoc: FakeDocument;
let activeRoots: Root[] = [];

function setupDomEnvironment(options?: {
  hash?: string;
  geolocation?: Geolocation | undefined;
}): FakeStorage {
  const doc = new FakeDocument();
  const storage = new FakeStorage();
  const winListeners: Record<string, EventListenerFn[]> = {};

  const navObj: Partial<Navigator> = {
    userAgent: "bun-test",
    clipboard: {
      writeText: async () => {},
    } as unknown as Clipboard,
  };
  if (options && "geolocation" in options) {
    if (options.geolocation !== undefined) {
      Object.defineProperty(navObj, "geolocation", {
        value: options.geolocation,
        configurable: true,
      });
    }
  } else {
    Object.defineProperty(navObj, "geolocation", {
      value: {
        getCurrentPosition: () => {},
      },
      configurable: true,
    });
  }

  const win: FakeWindow = {
    document: doc,
    location: { hash: options?.hash ?? "", href: "http://localhost/" },
    localStorage: storage,
    addEventListener: (type: string, fn: EventListenerFn) => {
      (winListeners[type] ??= []).push(fn);
    },
    removeEventListener: (type: string, fn: EventListenerFn) => {
      if (!winListeners[type]) return;
      winListeners[type] = winListeners[type].filter((item) => item !== fn);
    },
    dispatchEvent: (ev: FakeEvent) => {
      for (const fn of [...(winListeners[ev.type] ?? [])]) {
        fn(ev);
      }
      return !ev.defaultPrevented;
    },
    setInterval,
    clearInterval,
    setTimeout,
    clearTimeout,
    navigator: navObj as Navigator,
    Event: FakeEvent,
    HTMLElement: FakeElement,
    HTMLInputElement: FakeElement,
    HTMLSelectElement: FakeElement,
    HTMLIFrameElement: FakeIFrame,
  };
  doc.defaultView = win;

  Object.defineProperty(globalThis, "IS_REACT_ACT_ENVIRONMENT", {
    value: true,
    configurable: true,
  });
  Object.defineProperty(globalThis, "window", { value: win, configurable: true });
  Object.defineProperty(globalThis, "document", { value: doc, configurable: true });
  Object.defineProperty(globalThis, "localStorage", { value: storage, configurable: true });
  Object.defineProperty(globalThis, "navigator", { value: navObj, configurable: true });
  Object.assign(globalThis, {
    Node: FakeNode,
    Element: FakeElement,
    HTMLElement: FakeElement,
    HTMLIFrameElement: FakeIFrame,
    Event: FakeEvent,
  });

  activeDoc = doc;
  return storage;
}

let cachedCreateRoot: typeof import("react-dom/client").createRoot | null = null;

const ReduxProvider = Provider as React.ComponentType<{
  store: AppStore;
  children?: React.ReactNode;
}>;

async function mountWithStore(
  element: React.ReactElement,
  store: AppStore = makeStore()
): Promise<{ container: FakeElement; store: AppStore; unmount: () => Promise<void> }> {
  if (!cachedCreateRoot) {
    const clientMod = await import("react-dom/client");
    cachedCreateRoot = clientMod.createRoot;
  }
  const container = activeDoc.createElement("div");
  activeDoc.body.appendChild(container);
  const root = cachedCreateRoot(container as unknown as HTMLElement);
  activeRoots.push(root);

  await React.act(async () => {
    root.render(React.createElement(ReduxProvider, { store }, element));
  });

  return {
    container,
    store,
    unmount: async () => {
      await React.act(async () => {
        root.unmount();
      });
    },
  };
}

async function flushMicrotasks(ms = 15): Promise<void> {
  await React.act(async () => {
    await new Promise((resolve) => setTimeout(resolve, ms));
  });
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

beforeEach(() => {
  activeRoots = [];
});

afterEach(async () => {
  for (const root of activeRoots) {
    await React.act(async () => {
      root.unmount();
    });
  }
  activeRoots = [];
  globalThis.fetch = originalFetch;
  if (originalAudio === undefined) {
    delete (globalThis as Record<string, unknown>).Audio;
  } else {
    (globalThis as Record<string, unknown>).Audio = originalAudio;
  }
  if (originalNavigatorDescriptor) {
    Object.defineProperty(globalThis, "navigator", originalNavigatorDescriptor);
  }
  if (originalWindowDescriptor) {
    Object.defineProperty(globalThis, "window", originalWindowDescriptor);
  } else {
    delete (globalThis as Record<string, unknown>).window;
  }
  if (originalDocumentDescriptor) {
    Object.defineProperty(globalThis, "document", originalDocumentDescriptor);
  } else {
    delete (globalThis as Record<string, unknown>).document;
  }
  if (originalLocalStorageDescriptor) {
    Object.defineProperty(globalThis, "localStorage", originalLocalStorageDescriptor);
  } else {
    delete (globalThis as Record<string, unknown>).localStorage;
  }
});

describe("R1: DoaClient (/doa)", () => {
  const sampleDoas: DoaItem[] = [
    {
      id: 1,
      grup: "Doa Sebelum dan Sesudah Tidur",
      nama: "Doa Sebelum Tidur",
      ar: "بِاسْمِكَ اللّٰهُمَّ أَحْيَا وَأَمُوْتُ",
      tr: "Bismika Allahumma ahyaa wa amuut",
      idn: "Dengan nama-Mu ya Allah aku hidup dan aku mati",
      tentang: "HR. Al-Bukhari no. 6324",
      tag: ["tidur", "malam"],
    },
    {
      id: 2,
      grup: "Doa Makan dan Minum",
      nama: "Doa Sebelum Makan",
      ar: "بِسْمِ اللّٰهِ",
      tr: "Bismillah",
      idn: "Dengan menyebut nama Allah",
      tentang: "HR. Abu Dawud",
      tag: ["makan"],
    },
  ];

  it("renders accessible loading state while fetching from equran.id/api/doa", () => {
    const html = renderToStaticMarkup(
      React.createElement(ReduxProvider, { store: makeStore() }, React.createElement(DoaClient))
    );
    expect(html).toContain('role="status"');
    expect(html).toContain("Memuat kumpulan doa harian...");
  });

  it("renders error alert and retries fetch when Coba Lagi is clicked", async () => {
    setupDomEnvironment();
    let callCount = 0;
    const fetchMock = mock(async (url: RequestInfo | URL) => {
      callCount += 1;
      expect(String(url)).toBe("https://equran.id/api/doa");
      if (callCount === 1) {
        return jsonResponse({ status: "error" }, 500);
      }
      return jsonResponse({ status: "success", data: sampleDoas });
    });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const { container } = await mountWithStore(React.createElement(DoaClient));
    await flushMicrotasks();

    const alertEl = findFirst(container, (el) => el.getAttribute("role") === "alert");
    expect(alertEl).not.toBeNull();
    expect(alertEl?.textContent).toContain("Gagal Memuat Doa Harian");

    const retryBtn = findFirst(
      container,
      (el) => el.tagName === "BUTTON" && el.textContent.includes("Coba Lagi")
    );
    expect(retryBtn).not.toBeNull();

    await React.act(async () => {
      retryBtn!.click();
    });
    await flushMicrotasks();

    expect(callCount).toBe(2);
    expect(container.textContent).toContain("Doa Sebelum Tidur");
    expect(container.textContent).toContain("Doa Sebelum Makan");
  });

  it("renders Arabic RTL, Latin, translation, tentang, tags, and supports search/group/reset filters", async () => {
    setupDomEnvironment();
    globalThis.fetch = mock(async () =>
      jsonResponse({ status: "success", data: sampleDoas })
    ) as unknown as typeof fetch;

    const { container } = await mountWithStore(React.createElement(DoaClient));
    await flushMicrotasks();

    const arabicEls = findAll(
      container,
      (el) => el.getAttribute("dir") === "rtl" && el.getAttribute("lang") === "ar"
    );
    expect(arabicEls).toHaveLength(2);
    expect(arabicEls[0].textContent).toBe(sampleDoas[0].ar);

    expect(container.textContent).toContain("Bismika Allahumma ahyaa wa amuut");
    expect(container.textContent).toContain("Dengan nama-Mu ya Allah aku hidup dan aku mati");
    expect(container.textContent).toContain("HR. Al-Bukhari no. 6324");
    expect(container.textContent).toContain("#tidur");

    const searchInput = findFirst(
      container,
      (el) => el.tagName === "INPUT" && el.getAttribute("aria-label") === "Cari doa"
    );
    const groupSelect = findFirst(
      container,
      (el) => el.tagName === "SELECT" && el.getAttribute("aria-label") === "Filter grup doa"
    );
    expect(searchInput).not.toBeNull();
    expect(groupSelect).not.toBeNull();

    // Filter by group
    await React.act(async () => {
      setControlValue(groupSelect!, "Doa Makan dan Minum");
    });
    expect(container.textContent).toContain("Doa Sebelum Makan");
    expect(container.textContent).not.toContain("Doa Sebelum Tidur");

    // Search query yielding empty state + Reset Filter
    await React.act(async () => {
      setControlValue(searchInput!, "tidak-ada-doa-ini");
    });
    expect(container.textContent).toContain("Tidak ada doa yang sesuai");
    const resetBtn = findFirst(
      container,
      (el) => el.tagName === "BUTTON" && el.textContent.includes("Reset Filter")
    );
    expect(resetBtn).not.toBeNull();

    await React.act(async () => {
      resetBtn!.click();
    });
    expect(container.textContent).toContain("Doa Sebelum Tidur");
    expect(container.textContent).toContain("Doa Sebelum Makan");
  });
});

describe("R2: JadwalSholatClient (/jadwal-sholat)", () => {
  function createDay(dateISO: string, dayNum: number, overrides?: Partial<ShalatDay>): ShalatDay {
    return {
      tanggal: dayNum,
      tanggal_lengkap: dateISO,
      hari: "Kamis",
      imsak: "04:00",
      subuh: "04:10",
      terbit: "05:25",
      dhuha: "05:54",
      dzuhur: "11:45",
      ashar: "15:10",
      maghrib: "17:58",
      isya: "19:13",
      ...overrides,
    };
  }

  it("renders loading and error states", () => {
    const loadingHtml = renderToStaticMarkup(
      React.createElement(
        ReduxProvider,
        { store: makeStore() },
        React.createElement(JadwalSholatClient)
      )
    );
    expect(loadingHtml).toContain('role="status"');
    expect(loadingHtml).toContain("Memuat daftar wilayah...");

    const errorHtml = renderToStaticMarkup(
      React.createElement(
        ReduxProvider,
        { store: makeStore() },
        React.createElement(JadwalSholatClient, {
          initialError: "Koneksi gagal",
        })
      )
    );
    expect(errorHtml).toContain('role="alert"');
    expect(errorHtml).toContain("Koneksi gagal");
    expect(errorHtml).toContain("Coba Lagi");
  });

  it("fetches provinsi -> kabkota -> shalat, renders 8 slots, and supports location/month changes and retry", async () => {
    setupDomEnvironment();
    const calls: string[] = [];
    let failFirstJadwal = true;

    const jakartaSchedule: ShalatSchedule = {
      provinsi: "DKI Jakarta",
      kabkota: "Kota Jakarta",
      bulan: 12,
      tahun: 2026,
      bulan_nama: "Desember",
      jadwal: [createDay("2026-12-01", 1)],
    };

    const bandungSchedule: ShalatSchedule = {
      provinsi: "Jawa Barat",
      kabkota: "Kota Bandung",
      bulan: 1,
      tahun: 2026,
      bulan_nama: "Januari",
      jadwal: [createDay("2026-01-01", 1, { subuh: "04:15" })],
    };

    globalThis.fetch = mock(async (url: RequestInfo | URL) => {
      const urlStr = String(url);
      calls.push(urlStr);

      if (urlStr === "https://equran.id/api/v2/shalat/provinsi") {
        return jsonResponse({
          code: 200,
          message: "OK",
          data: ["DKI Jakarta", "Jawa Barat"],
        });
      }
      if (urlStr.startsWith("https://equran.id/api/v2/shalat/kabkota")) {
        const parsed = new URL(urlStr);
        const prov = parsed.searchParams.get("provinsi");
        return jsonResponse({
          code: 200,
          message: "OK",
          data: prov === "Jawa Barat" ? ["Kota Bandung", "Kab. Bogor"] : ["Kota Jakarta"],
        });
      }
      if (urlStr.startsWith("https://equran.id/api/v2/shalat?")) {
        if (failFirstJadwal) {
          failFirstJadwal = false;
          return jsonResponse({ code: 500, message: "Server jadwal error", data: null }, 500);
        }
        const parsed = new URL(urlStr);
        const prov = parsed.searchParams.get("provinsi");
        if (prov === "Jawa Barat") {
          return jsonResponse({ code: 200, message: "OK", data: bandungSchedule });
        }
        return jsonResponse({ code: 200, message: "OK", data: jakartaSchedule });
      }
      return jsonResponse({ code: 404, message: "Not found", data: null }, 404);
    }) as unknown as typeof fetch;

    const { container } = await mountWithStore(React.createElement(JadwalSholatClient));
    await flushMicrotasks();

    // First jadwal request failed -> error alert + Coba Lagi
    expect(findFirst(container, (el) => el.getAttribute("role") === "alert")?.textContent).toContain(
      "Server jadwal error"
    );
    const retryBtn = findFirst(
      container,
      (el) => el.tagName === "BUTTON" && el.textContent.includes("Coba Lagi")
    );
    expect(retryBtn).not.toBeNull();

    await React.act(async () => {
      retryBtn!.click();
    });
    await flushMicrotasks();

    expect(calls[0]).toBe("https://equran.id/api/v2/shalat/provinsi");
    expect(calls[1]).toBe(
      "https://equran.id/api/v2/shalat/kabkota?provinsi=DKI%20Jakarta"
    );
    expect(calls.some((u) => u.startsWith("https://equran.id/api/v2/shalat?"))).toBe(true);

    for (const slot of PRAYER_TIME_LABELS) {
      expect(container.textContent).toContain(slot.label);
    }
    expect(container.textContent).toContain("Kota Jakarta, DKI Jakarta");

    // Change province -> triggers kabkota + shalat for Jawa Barat / Kota Bandung
    const provSelect = findFirst(
      container,
      (el) => el.tagName === "SELECT" && el.getAttribute("aria-label") === "Pilih Provinsi"
    );
    const bulanSelect = findFirst(
      container,
      (el) => el.tagName === "SELECT" && el.getAttribute("aria-label") === "Pilih Bulan"
    );
    const tahunSelect = findFirst(
      container,
      (el) => el.tagName === "SELECT" && el.getAttribute("aria-label") === "Pilih Tahun"
    );
    const citySelect = findFirst(
      container,
      (el) => el.tagName === "SELECT" && el.getAttribute("aria-label") === "Pilih Kabupaten/Kota"
    );
    expect(provSelect).not.toBeNull();
    expect(citySelect).not.toBeNull();
    expect(bulanSelect).not.toBeNull();
    expect(tahunSelect).not.toBeNull();

    await React.act(async () => {
      setControlValue(provSelect!, "Jawa Barat");
    });
    await flushMicrotasks();

    expect(container.textContent).toContain("Kota Bandung, Jawa Barat");
    expect(container.textContent).toContain("04:15");
    expect(
      calls.some((u) =>
        u.startsWith("https://equran.id/api/v2/shalat/kabkota?provinsi=Jawa%20Barat")
      )
    ).toBe(true);

    // Changing month & year triggers new schedule fetch
    await React.act(async () => {
      setControlValue(bulanSelect!, "1");
    });
    await flushMicrotasks();
    await React.act(async () => {
      setControlValue(tahunSelect!, "2027");
    });
    await flushMicrotasks();
    expect(calls.some((u) => u.includes("bulan=1") && u.includes("tahun=2027"))).toBe(true);
  });

  it("does not show false next-prayer badge on non-today month, and shows post-Isya completion message on today", async () => {
    setupDomEnvironment();

    // Non-today schedule (year 2020)
    const pastSchedule: ShalatSchedule = {
      provinsi: "DKI Jakarta",
      kabkota: "Kota Jakarta",
      bulan: 1,
      tahun: 2020,
      bulan_nama: INDONESIAN_MONTHS[0],
      jadwal: [createDay("2020-01-01", 1)],
    };

    const pastMount = await mountWithStore(
      React.createElement(JadwalSholatClient, {
        initialProvinces: ["DKI Jakarta"],
        initialCities: ["Kota Jakarta"],
        initialSchedule: pastSchedule,
      })
    );
    expect(pastMount.container.textContent).not.toContain("Sholat Berikutnya");
    expect(pastMount.container.textContent).not.toContain(
      "Semua waktu sholat wajib hari ini telah selesai"
    );
    await pastMount.unmount();

    // Today's local date with all times = "00:00" so post-Isya is guaranteed at any time of day
    const now = new Date();
    const todayISO = formatLocalDateISO(now);
    const postIsyaSchedule: ShalatSchedule = {
      provinsi: "DKI Jakarta",
      kabkota: "Kota Jakarta",
      bulan: now.getMonth() + 1,
      tahun: now.getFullYear(),
      bulan_nama: INDONESIAN_MONTHS[now.getMonth()],
      jadwal: [
        createDay(todayISO, now.getDate(), {
          imsak: "00:00",
          subuh: "00:00",
          terbit: "00:00",
          dhuha: "00:00",
          dzuhur: "00:00",
          ashar: "00:00",
          maghrib: "00:00",
          isya: "00:00",
        }),
      ],
    };

    const todayMount = await mountWithStore(
      React.createElement(JadwalSholatClient, {
        initialProvinces: ["DKI Jakarta"],
        initialCities: ["Kota Jakarta"],
        initialSchedule: postIsyaSchedule,
      })
    );
    await flushMicrotasks();
    expect(todayMount.container.textContent).toContain("Hari Ini");
    expect(todayMount.container.textContent).toContain(
      "Semua waktu sholat wajib hari ini telah selesai"
    );
  });

  it("keeps Bulan and Tahun in sync when changed while kabkota or initial bootstrap is in flight", async () => {
    setupDomEnvironment();
    let resolveBootstrapProv!: (res: Response) => void;
    let resolveSlowJabarCities!: (res: Response) => void;
    const requestedSchedules: string[] = [];

    globalThis.fetch = mock(async (url: RequestInfo | URL) => {
      const urlStr = String(url);
      if (urlStr === "https://equran.id/api/v2/shalat/provinsi") {
        return new Promise<Response>((resolve) => {
          resolveBootstrapProv = resolve;
        });
      }
      if (urlStr.startsWith("https://equran.id/api/v2/shalat/kabkota")) {
        const prov = new URL(urlStr).searchParams.get("provinsi");
        if (prov === "Jawa Barat") {
          return new Promise<Response>((resolve) => {
            resolveSlowJabarCities = resolve;
          });
        }
        return jsonResponse({ code: 200, message: "OK", data: ["Kota Jakarta"] });
      }
      if (urlStr.startsWith("https://equran.id/api/v2/shalat?")) {
        const u = new URL(urlStr);
        const prov = u.searchParams.get("provinsi")!;
        const kabkota = u.searchParams.get("kabkota")!;
        const bulan = Number(u.searchParams.get("bulan"));
        const tahun = Number(u.searchParams.get("tahun"));
        requestedSchedules.push(`${prov}/${kabkota}:${bulan}-${tahun}`);
        return jsonResponse({
          code: 200,
          message: "OK",
          data: {
            provinsi: prov,
            kabkota,
            bulan,
            tahun,
            bulan_nama: INDONESIAN_MONTHS[bulan - 1],
            jadwal: [
              createDay(
                `${tahun}-${String(bulan).padStart(2, "0")}-01`,
                1
              ),
            ],
          },
        });
      }
      return jsonResponse({ code: 404, message: "Not found", data: null }, 404);
    }) as unknown as typeof fetch;

    const { container } = await mountWithStore(React.createElement(JadwalSholatClient));
    const provSelect = findFirst(
      container,
      (el) => el.tagName === "SELECT" && el.getAttribute("aria-label") === "Pilih Provinsi"
    )!;
    const bulanSelect = findFirst(
      container,
      (el) => el.tagName === "SELECT" && el.getAttribute("aria-label") === "Pilih Bulan"
    )!;
    const tahunSelect = findFirst(
      container,
      (el) => el.tagName === "SELECT" && el.getAttribute("aria-label") === "Pilih Tahun"
    )!;

    // 1. Change month while initial runBootstrap (provinsi fetch) is still pending
    await React.act(async () => {
      setControlValue(bulanSelect, "3");
    });
    resolveBootstrapProv(
      jsonResponse({ code: 200, message: "OK", data: ["DKI Jakarta", "Jawa Barat"] })
    );
    await flushMicrotasks();

    expect(bulanSelect.value).toBe("3");
    expect(container.textContent).toContain("Jadwal Bulan Maret");
    expect(requestedSchedules.at(-1)).toMatch(/^DKI Jakarta\/Kota Jakarta:3-/);

    // 2. Switch province to Jawa Barat, then change month & year while kabkota fetch is pending
    await React.act(async () => {
      setControlValue(provSelect, "Jawa Barat");
    });
    await React.act(async () => {
      setControlValue(bulanSelect, "5");
      setControlValue(tahunSelect, "2027");
    });
    resolveSlowJabarCities(
      jsonResponse({ code: 200, message: "OK", data: ["Kota Bandung"] })
    );
    await flushMicrotasks();

    expect(bulanSelect.value).toBe("5");
    expect(tahunSelect.value).toBe("2027");
    expect(container.textContent).toContain("Kota Bandung, Jawa Barat");
    expect(container.textContent).toContain("Jadwal Bulan Mei 2027");
    expect(requestedSchedules.at(-1)).toBe("Jawa Barat/Kota Bandung:5-2027");
  });
});

describe("R3: KiblatClient (/kiblat)", () => {
  it("detects geolocation, fetches AlAdhan Qibla API, and renders SVG compass with bearing & cardinal direction", async () => {
    setupDomEnvironment({
      geolocation: {
        getCurrentPosition: (success: PositionCallback) => {
          success({
            coords: {
              latitude: -6.2088,
              longitude: 106.8456,
              accuracy: 10,
              altitude: null,
              altitudeAccuracy: null,
              heading: null,
              speed: null,
              toJSON: () => ({}),
            },
            timestamp: Date.now(),
            toJSON: () => ({}),
          } as GeolocationPosition);
        },
        watchPosition: () => 0,
        clearWatch: () => {},
      },
    });

    const fetchMock = mock(async (url: RequestInfo | URL) => {
      expect(String(url)).toBe("https://api.aladhan.com/v1/qibla/-6.2088/106.8456");
      return jsonResponse({
        code: 200,
        status: "OK",
        data: {
          latitude: -6.2088,
          longitude: 106.8456,
          direction: 295.1517,
        },
      });
    });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const { container } = await mountWithStore(React.createElement(KiblatClient));
    await flushMicrotasks();

    const compassSvg = findFirst(
      container,
      (el) => el.tagName === "svg" && el.getAttribute("role") === "img"
    );
    expect(compassSvg).not.toBeNull();
    expect(compassSvg?.getAttribute("aria-label")).toContain("295.15");
    expect(compassSvg?.getAttribute("aria-label")).toContain("Barat Laut");
    expect(container.textContent).toContain("295.15° dari Utara");
    expect(container.textContent).toContain("Arah Barat Laut");
  });

  it("handles unsupported geolocation gracefully without crashing", async () => {
    setupDomEnvironment({ geolocation: undefined });
    const { container } = await mountWithStore(React.createElement(KiblatClient));
    await flushMicrotasks();

    const alertEl = findFirst(container, (el) => el.getAttribute("role") === "alert");
    expect(alertEl).not.toBeNull();
    expect(alertEl?.textContent).toContain("tidak mendukung layanan lokasi");
    // City presets remain usable
    expect(container.textContent).toContain("Bandung");
  });

  it("handles geolocation permission denied and API error with retry", async () => {
    setupDomEnvironment({
      geolocation: {
        getCurrentPosition: (_success: PositionCallback, error?: PositionErrorCallback | null) => {
          error?.({
            code: 1,
            message: "User denied Geolocation",
            PERMISSION_DENIED: 1,
            POSITION_UNAVAILABLE: 2,
            TIMEOUT: 3,
          });
        },
        watchPosition: () => 0,
        clearWatch: () => {},
      },
    });

    let apiAttempt = 0;
    globalThis.fetch = mock(async (url: RequestInfo | URL) => {
      apiAttempt += 1;
      if (apiAttempt === 1) {
        return jsonResponse({ code: 500 }, 500);
      }
      const preset = INDONESIAN_CITY_PRESETS.find((c) => c.name === "Bandung")!;
      expect(String(url)).toBe(
        `https://api.aladhan.com/v1/qibla/${preset.latitude}/${preset.longitude}`
      );
      return jsonResponse({
        code: 200,
        status: "OK",
        data: {
          latitude: preset.latitude,
          longitude: preset.longitude,
          direction: 295.21,
        },
      });
    }) as unknown as typeof fetch;

    const { container } = await mountWithStore(React.createElement(KiblatClient));
    await flushMicrotasks();

    // Geolocation permission denied alert
    expect(findFirst(container, (el) => el.getAttribute("role") === "alert")?.textContent).toContain(
      "Izin akses lokasi ditolak"
    );

    // Click city preset "Bandung" -> triggers API failure -> shows API error + Coba Lagi
    const bandungBtn = findFirst(
      container,
      (el) => el.tagName === "BUTTON" && el.textContent === "Bandung"
    );
    expect(bandungBtn).not.toBeNull();

    await React.act(async () => {
      bandungBtn!.click();
    });
    await flushMicrotasks();

    expect(container.textContent).toContain("Gagal Memuat Arah Kiblat");
    const retryBtn = findFirst(
      container,
      (el) => el.tagName === "BUTTON" && el.textContent.includes("Coba Lagi")
    );
    expect(retryBtn).not.toBeNull();

    await React.act(async () => {
      retryBtn!.click();
    });
    await flushMicrotasks();

    expect(container.textContent).toContain("295.21° dari Utara");
  });

  it("validates manual coordinate input and rejects blank inputs before fetching", async () => {
    setupDomEnvironment({ geolocation: undefined });
    const fetchMock = mock(async () =>
      jsonResponse({
        code: 200,
        status: "OK",
        data: { latitude: -7.7956, longitude: 110.3695, direction: 294.71 },
      })
    );
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const { container } = await mountWithStore(React.createElement(KiblatClient));

    const latInput = findFirst(
      container,
      (el) => el.tagName === "INPUT" && el.getAttribute("aria-label") === "Latitude"
    );
    const lngInput = findFirst(
      container,
      (el) => el.tagName === "INPUT" && el.getAttribute("aria-label") === "Longitude"
    );
    const submitBtn = findFirst(
      container,
      (el) => el.tagName === "BUTTON" && el.textContent.includes("Hitung Arah Kiblat")
    );
    expect(latInput).not.toBeNull();
    expect(lngInput).not.toBeNull();
    expect(submitBtn).not.toBeNull();

    // Blank submit is rejected without fetching
    await React.act(async () => {
      setControlValue(latInput!, "   ");
      setControlValue(lngInput!, "");
      submitBtn!.click();
    });
    expect(fetchMock).toHaveBeenCalledTimes(0);
    expect(container.textContent).toContain("Masukkan koordinat latitude");

    // Valid coordinates submit and fetch AlAdhan
    await React.act(async () => {
      setControlValue(latInput!, "-7.7956");
      setControlValue(lngInput!, "110.3695");
      submitBtn!.click();
    });
    await flushMicrotasks();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(container.textContent).toContain("294.71° dari Utara");
  });
});

describe("R4: HomeMenuClient, SuratReaderClient, PengaturanClient, Theme, PWA & Exclusions", () => {
  function createSampleAyats(count: number): Ayat[] {
    return Array.from({ length: count }, (_, idx) => {
      const nomorAyat = idx + 1;
      return {
        nomorAyat,
        teksArab: `آية ${nomorAyat}`,
        teksLatin: `Ayat ${nomorAyat}`,
        teksIndonesia: `Terjemahan ${nomorAyat}`,
        audio: {
          "01": `https://example.com/01/${nomorAyat}.mp3`,
          "02": `https://example.com/02/${nomorAyat}.mp3`,
          "03": `https://example.com/03/${nomorAyat}.mp3`,
          "04": `https://example.com/04/${nomorAyat}.mp3`,
          "05": `https://example.com/05/${nomorAyat}.mp3`,
        },
      };
    });
  }

  const sampleSuratSummary: SuratSummary = {
    nomor: 2,
    nama: "البقرة",
    namaLatin: "Al-Baqarah",
    jumlahAyat: 12,
    tempatTurun: "Madinah",
    arti: "Sapi Betina",
    deskripsi: "Surat kedua",
    audioFull: {
      "01": "https://example.com/full/01.mp3",
      "02": "https://example.com/full/02.mp3",
      "03": "https://example.com/full/03.mp3",
      "04": "https://example.com/full/04.mp3",
      "05": "https://example.com/full/05.mp3",
    },
  };

  const sampleSuratDetail: SuratDetail = {
    ...sampleSuratSummary,
    ayat: createSampleAyats(12),
    suratSelanjutnya: false,
    suratSebelumnya: false,
  };

  it("HomeMenuClient links to all 5 finished routes with no Segera Hadir badge", () => {
    const html = renderToStaticMarkup(
      React.createElement(ReduxProvider, { store: makeStore() }, React.createElement(HomeMenuClient))
    );

    expect(html).toContain('href="/surat"');
    expect(html).toContain('href="/doa"');
    expect(html).toContain('href="/jadwal-sholat"');
    expect(html).toContain('href="/kiblat"');
    expect(html).toContain('href="/pengaturan"');
    expect(html).not.toContain("Segera Hadir");
  });

  it("SuratReaderClient supports Putar Surat Penuh and #ayat-{n} Book mode page jump", async () => {
    setupDomEnvironment({ hash: "#ayat-7" });

    const playedSources: string[] = [];
    class MockAudio {
      src: string;
      onended: (() => void) | null = null;
      onerror: (() => void) | null = null;

      constructor(src: string) {
        this.src = src;
        playedSources.push(src);
      }

      play(): Promise<void> {
        return Promise.resolve();
      }

      pause(): void {}
    }
    (globalThis as Record<string, unknown>).Audio = MockAudio;

    const { container } = await mountWithStore(
      React.createElement(SuratReaderClient, {
        surat: sampleSuratDetail,
        suratList: [sampleSuratSummary],
      })
    );
    await flushMicrotasks(60);

    // Book mode jumped from page 1 (ayats 1-5) to page 2 (ayats 6-10) for #ayat-7
    expect(container.textContent).toContain("Halaman 2 dari 3");
    expect(findFirst(container, (el) => el.id === "ayat-7")).not.toBeNull();

    // Putar Surat Penuh triggers audioFull[qari] and toggles FloatingAudioPlayer to full-surah state
    const playFullBtn = findFirst(
      container,
      (el) => el.tagName === "BUTTON" && el.textContent.includes("Putar Surat Penuh")
    );
    expect(playFullBtn).not.toBeNull();

    await React.act(async () => {
      playFullBtn!.click();
    });

    expect(playedSources).toContain("https://example.com/full/05.mp3");
    expect(container.textContent).toContain("Hentikan Surat");
    expect(container.textContent).toContain("Memutar surat penuh");
  });

  it("PengaturanClient renders Ayat per Halaman (Mode Buku) selector and updates Redux store", async () => {
    setupDomEnvironment();
    const store = makeStore();
    const { container } = await mountWithStore(
      React.createElement(PengaturanClient),
      store
    );

    expect(container.textContent).toContain("Ayat per Halaman (Mode Buku)");
    const btn10 = findFirst(
      container,
      (el) => el.tagName === "BUTTON" && el.textContent === "10"
    );
    expect(btn10).not.toBeNull();

    await React.act(async () => {
      btn10!.click();
    });

    expect(store.getState().reader.ayatsPerPage).toBe(10);
    expect(btn10?.getAttribute("aria-pressed")).toBe("true");
  });

  it("verifies theme variables, route metadata, sw.js v2, no Segera Hadir, and no Supabase", () => {
    const projectRoot = process.cwd();

    // Metadata exports on all App Router pages
    expect(String(doaMetadata.title)).toContain("Doa");
    expect(String(jadwalMetadata.title)).toContain("Jadwal Sholat");
    expect(String(kiblatMetadata.title)).toContain("Arah Kiblat");
    expect(String(pengaturanMetadata.title)).toContain("Pengaturan");
    expect(String(suratMetadata.title)).toContain("Daftar Surat");

    // Theme variables across updated/new components & no hardcoded text-stone-900 in FloatingAudioPlayer
    const themedFiles = [
      "src/components/DoaClient.tsx",
      "src/components/JadwalSholatClient.tsx",
      "src/components/KiblatClient.tsx",
      "src/components/HomeMenuClient.tsx",
      "src/components/PengaturanClient.tsx",
      "src/components/FloatingAudioPlayer.tsx",
    ];
    for (const relPath of themedFiles) {
      const content = readFileSync(join(projectRoot, relPath), "utf8");
      expect(content).toContain("var(--bg-card)");
      expect(content).toContain("var(--text-primary)");
      expect(content).toContain("var(--accent)");
    }

    const floatingPlayerSrc = readFileSync(
      join(projectRoot, "src/components/FloatingAudioPlayer.tsx"),
      "utf8"
    );
    expect(floatingPlayerSrc).not.toContain("text-stone-900");

    // Service worker v2 and app shell routes
    const swSrc = readFileSync(join(projectRoot, "public/sw.js"), "utf8");
    expect(swSrc).toContain("quran-pwa-v2");
    for (const route of ["/", "/doa", "/jadwal-sholat", "/kiblat", "/pengaturan"]) {
      expect(swSrc).toContain(`"${route}"`);
    }

    // No "Segera Hadir" anywhere in src/ (excluding __tests__) or public/, and no Supabase anywhere
    const pkgSrc = readFileSync(join(projectRoot, "package.json"), "utf8");
    expect(pkgSrc.toLowerCase()).not.toContain("supabase");

    const collectFiles = (dir: string): string[] => {
      if (!existsSync(dir)) return [];
      const entries = readdirSync(dir, { withFileTypes: true });
      const files: string[] = [];
      for (const entry of entries) {
        const full = join(dir, entry.name);
        if (entry.isDirectory()) {
          if (entry.name === "__tests__") continue;
          files.push(...collectFiles(full));
        } else if (/\.(ts|tsx|js|mjs|css|json)$/.test(entry.name)) {
          files.push(full);
        }
      }
      return files;
    };

    const productFiles = [
      ...collectFiles(join(projectRoot, "src")),
      ...collectFiles(join(projectRoot, "public")),
    ];
    expect(productFiles.length).toBeGreaterThan(0);

    for (const filePath of productFiles) {
      const content = readFileSync(filePath, "utf8");
      expect(content).not.toContain("Segera Hadir");
      expect(content.toLowerCase()).not.toContain("supabase");
    }
  });
});
