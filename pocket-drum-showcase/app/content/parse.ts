/**
 * A tiny reader for app/content/*.md, the files the team writes in.
 *
 *   ## Title           a section (or "# Name" for a whole growth statement)
 *   kind: Success      settings, on the lines right under the title
 *   status: outline    "outline" tags its heading Outline, "done" shows it plain
 *
 *   A paragraph.       blank lines split paragraphs
 *   - a list item      lines starting "- " become a list
 *
 * HTML comments (<!-- ... -->) are ignored, so notes to yourself can stay in.
 */

export type Block = { type: "p"; text: string } | { type: "list"; items: string[] };
export type Section = { title: string; meta: Record<string, string>; body: Block[]; draft: boolean };
export type Statement = { name: string; parts: Section[] };

const strip = (md: string) => md.replace(/<!--[\s\S]*?-->/g, "");

function body(lines: string[]): Block[] {
  const out: Block[] = [];
  let para: string[] = [];
  let list: string[] | null = null;
  const endPara = () => { if (para.length) out.push({ type: "p", text: para.join(" ") }); para = []; };
  const endList = () => { if (list) out.push({ type: "list", items: list }); list = null; };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) { endPara(); endList(); continue; }
    if (line.startsWith("- ")) { endPara(); (list ??= []).push(line.slice(2)); continue; }
    endList();
    para.push(line);
  }
  endPara(); endList();
  return out;
}

function section(chunk: string): Section {
  const lines = chunk.split("\n");
  const title = (lines.shift() ?? "").trim();
  const meta: Record<string, string> = {};
  let i = 0;
  while (i < lines.length && /^[a-z]+:\s*\S/i.test(lines[i].trim())) {
    const [key, ...rest] = lines[i].trim().split(":");
    meta[key.trim().toLowerCase()] = rest.join(":").trim();
    i++;
  }
  return { title, meta, body: body(lines.slice(i)), draft: (meta.status ?? "outline") !== "done" };
}

/** "## " sections: the reflection entries. */
export function sections(md: string): Section[] {
  return strip(md).split(/^## /m).slice(1).map(section);
}

/** "# Name" statements, each made of "## " parts: the growth statements. */
export function statements(md: string): Statement[] {
  return strip(md).split(/^# /m).slice(1).map((chunk) => {
    const [head, ...parts] = chunk.split(/^## /m);
    return { name: head.trim(), parts: parts.map(section) };
  });
}
