# WebGPU ImageGen

Generate AI images locally in your browser, even without a dedicated GPU.

[中文说明](README.zh.md)

Extract the project and open `index.html` in recent Windows Edge with WebGPU enabled. Select a model at the top of the Chinese interface. Each switch opens the corresponding runner in the same tab. Save results first and select the matching model folder after switching. No build step. Shader downloads may require internet access.

| Model | Open locally | File list (bytes) | Observed generation |
| --- | --- | --- | --- |
| [Bonsai](https://huggingface.co/prism-ml/bonsai-image-ternary-4B-mlx-2bit) | studio-scheduler-direct.html | [Bonsai](bonsai.json) | 66.8 s |
| [DreamLite Mobile](https://huggingface.co/carlofkl/DreamLite-mobile) | dreamlite/index-direct.html | [DreamLite](dreamlite.json) | 60.5 s |
| Qwen Image 2.1 Turbo | qwen-turbo/index-direct.html | [Qwen](qwen.json) | 109.5 s |

Download the listed files into a separate model folder per model, preserving relative paths. For Qwen, use three subfolders. Fill [q](https://huggingface.co/Qwen/Qwen-Image-2.1-Turbo), [qg](https://huggingface.co/unsloth/Qwen-Image-2.1-Turbo-GGUF) and [te](https://huggingface.co/unsloth/Qwen3-VL-8B-Instruct-GGUF) from their respective repositories. Select their parent folder in the page.

Start with one image at 512 × 512. Stop if the GPU device is lost. Earlier builds caused driver hangs. Times are individual Intel Arc 140T laptop runs with 32 GB system RAM across development builds. Only Qwen completed the latest direct-read workflow on that machine.

![Spring Tea House, a green sign with four gold Chinese characters](teahouse.png)

Qwen, 中文招牌 preset, seed 0, 8 steps. Loading took another 0.5 s.

## Development

The pages contain inline runtime code. The separate scheduler and split files are reference sources. Edits to them do not automatically update the HTML. Run `node test-split.mjs` inside `qwen-turbo` to check output channel coverage.

## Licensing

See [LICENSE](LICENSE) and [NOTICE](NOTICE) for the bundled Apache-2.0 runtime. Check each model's terms before use. Qwen requires separate permission for commercial use. DreamLite is for noncommercial use. No weights are included.
