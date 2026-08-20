import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "墙面除霉";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "wall_mold",
    description: "墙面除霉：按参数返回居家防霉除湿方案。",
    parameters: {"area":{"type":"string","description":"霉斑情况（小面积霉斑/大面积霉斑/墙角霉斑/天花板霉斑/霉斑复发），默认小面积霉斑"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const area = a.area || "小面积霉斑";
  const rows = {
    "小面积霉斑": { clean: "戴手套口罩，用稀释漂白水（1:10）擦拭", note: "擦后通风干燥，勿直接喷浓漂白水" },
    "大面积霉斑": { clean: "建议请专业除霉公司处理", note: "大面积说明墙体受潮，需查漏水源" },
    "墙角霉斑": { clean: "漂白水擦拭+涂防霉漆", note: "墙角易结露，先解决保温" },
    "天花板霉斑": { clean: "高处用长杆+除霉剂，注意防护", note: "天花板霉斑多因楼上渗水，先查源头" },
    "霉斑复发": { clean: "除霉后做防水/防潮处理（防霉涂料）", note: "复发=根源未除，查渗漏和湿度" },
  };
  const r = rows[area] || rows["小面积霉斑"];
  return { output: { area, clean: r.clean, note: r.note, tip: "除霉安全：戴手套口罩护目镜、通风作业、勿混用漂白水与洁厕灵（产生毒气）。" } };
})(args),
  }));
}

export { apply, inject, name };
