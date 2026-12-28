# Violet Labs build of sysml-grpc

This branch is OpenSysML 0.13.0 plus a backport of
[Open-MBEE/OpenSysML#3461](https://github.com/Open-MBEE/OpenSysML/pull/3461), which makes a compact
API JSON export without derived properties about three times faster. Nothing else differs. It exists
until Violet moves to an OpenSysML release that has the change.

`.github/workflows/violet-sysml-grpc.yml` builds the server for Linux (x64, arm64) and macOS
(arm64) and publishes one npm package per platform to GitHub Packages:
`@violetlabsinc/sysml-grpc-<os>-<cpu>`. Violet points `$OPENSYSML_BINARY` at the one it installs.

To release, tag a commit of this branch and push the tag. The version is what follows `violet/`:

    git tag violet/0.13.0-violet.2 && git push origin violet/0.13.0-violet.2

To check a published binary, build it from a depth-1 clone of the tag, as CI does: Go embeds a version
it derives from the tags it can see, so a full clone gives another hash. 0.13.0-violet.1 was published
by the single-job workflow in its tag; the publish job that replaced it has not run yet.

Tags must not start with `v`: upstream's release workflows run on those.

A new change goes on this branch as its own commit. Work meant for upstream belongs on a
`feature/` branch cut from `develop`, never on this one.
