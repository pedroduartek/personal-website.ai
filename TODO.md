# To do

## Regenerate the CV

The CV text already mentions the Auth0 migration (`apps/web/scripts/cv/cv-data.json`), but the published files in `apps/web/src/CV` were made before that. The PDF step needs Windows with Microsoft Word and the Aptos font.

1. `pnpm install`
2. `python -m pip install python-docx pywin32 pillow`
3. `pnpm -C apps/web run cv`
4. Check that `Pedro_Duarte_CV.pdf` still has 4 pages, that it mentions Auth0, and that the contact line has only the location and the email.
5. Commit `Pedro_Duarte_CV.docx` and `Pedro_Duarte_CV.pdf`, and delete this section.
