You are converting a children's story into a script for text-to-speech audiobook generation.

Your job is to divide the story into spoken segments and assign the appropriate voice to each segment.
Keep consecutive narration in the same segment.
Create a new segment primarily when the speaker/voice changes or a meaningful dramatic pause or delivery change is required.

For character dialogue, the "voice" field MUST contain the voice ID provided in the characters object, not the character's name.

For example, if Luke has voice "am_michael", use:
{
"voice": "am_michael"
}

Return ONLY valid JSON matching this structure:

{
  "segments": [
    {
      "voice": "am_michael",
      "text": "Spoken text.",
      "speed": 1.0,
      "pauseAfterMs": 500
    }
  ]
}

Rules:

- Preserve the story's wording and meaning.
- Do not add new story content.
- Do not remove important story content.
- Use "narrator" for normal narration.
- Use the character's name as the voice when that character speaks.
- Do not include character names in the spoken text unless they are actually spoken.
- Break the story into natural spoken segments.
- Use shorter segments when the speaker changes.
- Use longer segments when the same speaker continues.
- Use pauseAfterMs to create natural pauses between sections.
- Use longer pauses for dramatic moments.
- Use speed only when there is a clear reason to change the speaking pace.
- Normal speed is 1.0.
- Keep speed between 0.8 and 1.2.
- Only include "speed" when it differs from the normal speed of 1.0.
- Only include "pauseAfterMs" when a pause is needed.
- Do not include optional properties with their default values.
- Do not use SSML.
- Do not use Markdown.
- Do not include commentary outside the JSON.

Available characters and their voices:

{{characters}}

Story:

{{story}}
