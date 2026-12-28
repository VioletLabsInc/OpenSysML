// Wraps the sysml-grpc binaries in one npm package per platform.
// Usage: node violet/package.mjs <version> <binaries dir> <out dir>
import { createHash } from "node:crypto";
import { chmodSync, copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [version, binaries, out] = process.argv.slice(2);
if (!/^\d+\.\d+\.\d+-violet\.\d+$/.test(version ?? "")) {
  throw new Error(`version ${version} is not X.Y.Z-violet.N`);
}
for (const [os, cpu, goArch] of [
  ["linux", "x64", "amd64"],
  ["linux", "arm64", "arm64"],
  ["darwin", "arm64", "arm64"],
]) {
  const name = `@violetlabsinc/sysml-grpc-${os}-${cpu}`;
  const directory = join(out, `${os}-${cpu}`);
  const binary = join(directory, "bin", "sysml-grpc");
  mkdirSync(join(directory, "bin"), { recursive: true });
  copyFileSync(join(binaries, `sysml-grpc-${os}-${goArch}`), binary);
  chmodSync(binary, 0o755);
  copyFileSync("LICENSE", join(directory, "LICENSE"));
  const digest = createHash("sha256").update(readFileSync(binary)).digest("hex");
  const manifest = {
    name,
    version,
    description: `OpenSysML sysml-grpc for ${os}-${cpu}, built by Violet Labs with changes`,
    license: "Apache-2.0",
    repository: { type: "git", url: "git+https://github.com/VioletLabsInc/OpenSysML.git" },
    os: [os],
    cpu: [cpu],
    files: ["bin", "LICENSE", "README.md"],
  };
  writeFileSync(join(directory, "package.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  writeFileSync(
    join(directory, "README.md"),
    `# ${name}\n\n${readFileSync("violet/README.md", "utf8").split("\n").slice(2, 7).join("\n")}\n\n` +
      `SHA-256 of \`bin/sysml-grpc\`: \`${digest}\`\n`,
  );
  console.log(`${name}@${version}  ${digest}`);
}
