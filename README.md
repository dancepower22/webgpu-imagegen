# WebGPU ImageGen

[v0.1.0 preview · Release notes](CHANGELOG.md)

Generate AI images locally in your browser, even without a dedicated GPU.

[中文说明](README.zh.md) · [Model files](MODELS.md) · [Contributing](CONTRIBUTING.md)

![Model selection](assets/home.png)

![Chinese-language WebGPU ImageGen interface showing a lighthouse at sunset](assets/studio.png)

## Quick start

1. Extract the entire project. Use a recent version of Microsoft Edge on Windows with WebGPU and folder access enabled. The app has a Chinese interface and needs no build step.
2. Download [one supported model](MODELS.md) separately. Keep its folder structure intact.
3. Open `index.html` in Edge. Click a model on the home page and click **选择模型文件夹**. Folder selection checks files without starting inference.
4. Start at 512 × 512 with **仅解码** unchecked. Click **生成一张**. The initial lighthouse is a sample. Click **下载 PNG** on the finished image before switching models.

## One prompt, three models

| Qwen Image 2.1 Turbo | DreamLite Mobile | Bonsai 4B |
| --- | --- | --- |
| ![Qwen](images/qwen-turbo-512.png) | ![DreamLite](images/dreamlite-512.png) | ![Bonsai](images/bonsai-gpu-512x512.png) |
| 0.5 s + 115.3 s | 0.3 s + 39.4 s | 0.3 s + 71.2 s |

Load + generation times from one run each on an Intel Arc 140T laptop with 32 GB system RAM, before the latest UI changes. Seed 0, 512 × 512, eight steps for Qwen and four for the others. Performance and stability vary by device.

> 傍晚，悬崖上的一座白色灯塔，暖橙色的天空与深蓝色的大海。油画风格，完整灯塔入画。

The **中文招牌** preset tests Chinese lettering with Qwen.

<img src="teahouse.png" width="320" alt="Spring Tea House sign reading 春日茶馆">

## Limits and privacy

- Experimental text-to-image inference. Only Bonsai has selectable dimensions. Start with one tab and one image. Early builds caused driver hangs. Stop on GPU device loss. Save the run log under **运行日志** and review it before sharing.
- Model weights are read locally. Shader requests may reach hf-mirror.com and huggingface.co. Browser storage may retain prompts, checkpoints and a shared gallery of the 12 latest images across models. Save important images separately.
- Use **仅解码** only after a matching checkpoint has been saved. Keep the model, prompt and dimensions identical. A GPU fault requires diagnosis before retrying.

## License

Project code uses [Apache-2.0](LICENSE). See [NOTICE](NOTICE) for third-party components. Each model has [separate terms](MODELS.md). Example images illustrate evaluation results. Check applicable rights before reuse.
