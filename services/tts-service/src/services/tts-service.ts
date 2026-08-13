import {GenerateOptions, KokoroTTS} from "kokoro-js";
import fs from "node:fs/promises";
import path from "node:path";

export interface GenerateAudioRequest extends GenerateOptions {
  text: string;
}

export interface GenerateAudioResponse {
  filePath: string;
}

export class TtsService {
  private tts?: KokoroTTS;
  private loading?: Promise<KokoroTTS>;

  async generate(
    request: GenerateAudioRequest
  ): Promise<GenerateAudioResponse> {
    const tts = await this.getTts();


    const audio = await tts.generate(request.text, {
      voice: request.voice ?? "af_heart",
      speed: request.speed ?? 1
    });

    const outputDir = path.join(
      process.cwd(),
      "data",
      "audio"
    );

    await fs.mkdir(outputDir, {
      recursive: true
    });

    const fileName = `${crypto.randomUUID()}.wav`;
    const filePath = path.join(
      outputDir,
      fileName
    );

    await audio.save(filePath);

    return {
      filePath
    };
  }

  private async getTts(): Promise<KokoroTTS> {
    if (this.tts) {
      return this.tts;
    }

    if (!this.loading) {
      this.loading = KokoroTTS.from_pretrained(
        "onnx-community/Kokoro-82M-v1.0-ONNX",
        {
          dtype: "q8",
          device: "cpu"
        }
      );
    }

    this.tts = await this.loading;

    return this.tts;
  }
}
