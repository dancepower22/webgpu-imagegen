# WebGPU ImageGen

[v0.1.0 预览版 · 更新记录](CHANGELOG.md)

即使没有独立显卡，也能在浏览器中本地生成 AI 图像。

[English](README.md) · [模型下载与许可](MODELS.md) · [贡献指南](CONTRIBUTING.md)

![模型首页](assets/home.png)

![画室界面](assets/studio.png)

## 快速开始

1. 完整解压项目。使用支持 WebGPU 和文件夹选择的 Windows Edge，无需编译或安装 Python。
2. 先按[清单](MODELS.md)下载一个模型，保留目录结构。仓库不含权重。
3. 打开 `index.html`，在首页点击模型进入画室，再点击「选择模型文件夹」。检查目录不会启动生成。
4. 首次使用 512 × 512，保持「仅解码」未勾选，点击「生成一张」。初始灯塔为示例。完成后点击「下载 PNG」，切换模型前保存成品和日志。

## 同题实测

| Qwen Image 2.1 Turbo | DreamLite Mobile | Bonsai 4B |
| --- | --- | --- |
| ![Qwen](images/qwen-turbo-512.png) | ![DreamLite](images/dreamlite-512.png) | ![Bonsai](images/bonsai-gpu-512x512.png) |
| 0.5 s + 115.3 s | 0.3 s + 39.4 s | 0.3 s + 71.2 s |

上表为界面改版前的单次加载时间和生成时间。测试使用 Intel Arc 140T 核显、32 GB 系统内存、512 × 512、种子 0。Qwen 为 8 步，另两款为 4 步。测试者听到 DreamLite 风扇声比 Qwen 大，未测分贝。

> 傍晚，悬崖上的一座白色灯塔，暖橙色的天空与深蓝色的大海。油画风格，完整灯塔入画。

选择 Qwen 的「中文招牌」可测试中文文字。下图为「春日茶馆」实测结果。

<img src="teahouse.png" width="320" alt="春日茶馆">

## 使用边界

- 目前支持文生图，只有 Bonsai 可调整尺寸。建议一次只在一个标签页生成一张。旧版曾触发驱动挂起，遇到设备丢失请停止重试，展开「运行日志」保存记录，分享前检查隐私。
- 本地直读权重，着色器可能访问 hf-mirror.com 和 huggingface.co。浏览器可能保留提示词、去噪存档和 三个模型共享的最近 12 张作品。重要图片请另存。
- 只有确认去噪存档已保存后才使用「仅解码」。模型、提示词、尺寸须保持一致。若发生 GPU 故障，先排查原因。

项目代码采用 [Apache-2.0](LICENSE)。[第三方组件](NOTICE)和[模型](MODELS.md)各有许可。样图用于展示测评结果，复用前请核对相关权利。
