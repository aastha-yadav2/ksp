import catalyst from "zcatalyst-sdk-node";

export function getCatalystApp(req: any) {
  return catalyst.initialize(req);
}