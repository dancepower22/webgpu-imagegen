# Model files · 模型下载

Choose one model. Follow the linked JSON file list, keeping relative paths and filenames. Values are bytes. Verify downloads against the publisher's checksums where available. Select the folder containing the listed paths in Edge.

任选一款。按 JSON 清单逐项下载，保留相对路径和文件名，数值为字节数。文件大小只能初步检查完整性。若上游提供校验值，请一并核对。选目录时选择清单路径的共同根目录。

| Model | Files | Source and terms |
| --- | --- | --- |
| Bonsai | [3.89 GB](bonsai.json) | [Prism ML](https://huggingface.co/prism-ml/bonsai-image-ternary-4B-mlx-2bit/tree/main) · Apache-2.0 |
| DreamLite Mobile | [5.06 GB](dreamlite.json) | [carlofkl](https://huggingface.co/carlofkl/DreamLite-mobile/tree/main) · CC BY-NC 4.0 仅非商业用途 |
| Qwen Image 2.1 Turbo | [6.43 GB](qwen.json) | [Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1-Turbo/blob/main/LICENSE) · 仅研究评估，商用需另获许可 |

## Qwen

Create three subfolders under a single directory. Remove the first path component when looking up each file in its source repository. Review each source's terms.

在同一个目录下建立三个子目录。清单中首段目录名是本地前缀，下载时从上游仓库根目录查找其余路径。

- [q](https://huggingface.co/Qwen/Qwen-Image-2.1-Turbo/tree/main) · configuration, tokenizer, VAE
- [qg](https://huggingface.co/unsloth/Qwen-Image-2.1-Turbo-GGUF/tree/main) · qwen-image-2.1-turbo-Q2_K.gguf
- [te](https://huggingface.co/unsloth/Qwen3-VL-8B-Instruct-GGUF/tree/main) · Qwen3-VL-8B-Instruct-Q2_K.gguf

Select the parent of q, qg and te. 选择同时包含这三个目录的文件夹。

## Evaluation images · 评测图片

| Files | Origin | Model terms |
| --- | --- | --- |
| images/bonsai-gpu-512x512.png | Prism ML Bonsai Image | [Apache 2.0](https://huggingface.co/prism-ml/bonsai-image-ternary-4B-mlx-2bit/blob/main/LICENSE) |
| images/dreamlite-512.png | carlofkl DreamLite Mobile | [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) |
| images/qwen-turbo-512.png, teahouse.png | Qwen Image 2.1 Turbo | [Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1-Turbo/blob/main/LICENSE) |

These images document local evaluation runs. The screenshots in assets also show those outputs. Model terms govern the models. This project makes no separate grant of rights to the generated images under its code license. Check the terms applicable to your intended use before redistribution or commercial use.

以上图片来自本地评测，assets 目录中的界面截图也包含评测结果。表中列出模型自身的许可。项目代码许可未另行授予生成图片的使用权。转载或商用前请按具体用途核实相关权利。
