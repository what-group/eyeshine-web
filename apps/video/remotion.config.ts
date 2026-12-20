import { Config } from "@remotion/cli/config"
import { enableTailwind } from "@remotion/tailwind-v4"

Config.overrideBundlerConfig(enableTailwind)
Config.setChromiumOpenGlRenderer("angle")
Config.setVideoImageFormat("jpeg")
Config.setJpegQuality(92)
Config.setCrf(16)
