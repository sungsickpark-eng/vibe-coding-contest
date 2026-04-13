"use client";

import { useRef, useState, useTransition } from "react";
import { ImageUp, LoaderCircle, Upload, X } from "lucide-react";

import { Button } from "@/components/ui/button";

import { submitEntry } from "./actions";

const categories = ["웹 사이트", "웹 앱", "모바일 앱", "크롬 익스텐션", "데스크톱 앱", "기타"];
const tools = [
  "Claude",
  "ChatGPT",
  "Cursor",
  "Gemini",
  "GitHub Copilot",
  "Perplexity",
  "v0",
  "Replit AI",
  "Codeium",
  "Windsurf",
];
const maxThumbnailSize = 5 * 1024 * 1024;

type UploadResponse = {
  fileKey: string;
  publicUrl: string;
};

type EditableEntry = {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnailUrl: string;
  category: string;
  aiTools: string[];
  tags: string[];
  githubUrl: string;
  buildHours?: number;
};

type SubmitFormProps = {
  isAdmin: boolean;
  editableEntry?: EditableEntry | null;
};

export function SubmitForm({ isAdmin, editableEntry = null }: SubmitFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState(editableEntry?.thumbnailUrl ?? "");
  const [uploadError, setUploadError] = useState("");
  const [uploadMessage, setUploadMessage] = useState(
    editableEntry?.thumbnailUrl
      ? "현재 등록된 썸네일입니다. 새 파일을 올리면 교체됩니다."
      : "파일을 업로드하면 썸네일 URL이 자동으로 채워집니다."
  );
  const [isUploading, startUploadTransition] = useTransition();
  const customToolsDefault = editableEntry
    ? editableEntry.aiTools.filter((tool) => !tools.includes(tool)).join(", ")
    : "";

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (isAdmin) {
      setUploadError("운영자 계정은 출품 이미지를 업로드할 수 없습니다.");
      setUploadMessage("");
      event.target.value = "";
      return;
    }

    if (file.size > maxThumbnailSize) {
      setUploadError("썸네일은 5MB 이하 이미지 파일만 업로드할 수 있습니다.");
      setUploadMessage("");
      event.target.value = "";
      return;
    }

    startUploadTransition(async () => {
      try {
        setUploadError("");
        setUploadMessage("R2에 썸네일을 업로드하는 중입니다...");

        const uploadFormData = new FormData();
        uploadFormData.append("file", file);

        const uploadApiResponse = await fetch("/api/upload", {
          method: "POST",
          body: uploadFormData,
        });

        if (!uploadApiResponse.ok) {
          const payload = await uploadApiResponse.json().catch(() => null);
          throw new Error(payload?.error ?? "이미지 업로드에 실패했습니다.");
        }

        const { publicUrl } = (await uploadApiResponse.json()) as UploadResponse;

        setThumbnailUrl(publicUrl);
        setUploadMessage("썸네일 업로드가 완료되었습니다.");
      } catch (error) {
        const message = error instanceof Error ? error.message : "썸네일 업로드 중 오류가 발생했습니다.";
        setUploadError(message);
        setUploadMessage("");
      } finally {
        event.target.value = "";
      }
    });
  };

  return (
    <form action={submitEntry} className="submit-form-shell mt-6 space-y-4">
      {editableEntry ? <input type="hidden" name="entryId" value={editableEntry.id} /> : null}
      {isAdmin ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700">
          운영자 계정은 출품에 참여할 수 없습니다.
        </div>
      ) : null}

      <fieldset disabled={isAdmin} className="space-y-4 min-w-0 max-w-full disabled:cursor-not-allowed disabled:opacity-60">
      <label className="block">
        <span className="mb-1 block text-sm font-medium">제목</span>
        <input name="title" className="w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="최대 60자" defaultValue={editableEntry?.title ?? ""} required />
      </label>

      <label className="block">
        <span className="mb-1 block text-sm font-medium">설명</span>
        <textarea name="description" className="min-h-28 w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="최대 500자" defaultValue={editableEntry?.description ?? ""} required />
      </label>

      <label className="block">
        <span className="mb-1 block text-sm font-medium">작품 URL</span>
        <input name="url" type="url" className="w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="https://" defaultValue={editableEntry?.url ?? ""} required />
      </label>

      <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
          <ImageUp className="size-4" />
          <span>썸네일 업로드</span>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            type="button"
            variant="outline"
            className="justify-center"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
          >
            {isUploading ? <LoaderCircle className="size-4 animate-spin" /> : <Upload className="size-4" />}
            {isUploading ? "업로드 중" : "이미지 선택"}
          </Button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="hidden"
            onChange={handleFileChange}
          />

          <p className="text-sm text-slate-600">PNG, JPG, WEBP, GIF / 최대 5MB</p>
        </div>

        {thumbnailUrl ? (
          <div className="thumbnail-preview-frame overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="flex h-52 w-full items-center justify-center overflow-hidden bg-slate-100">
              <img
                src={thumbnailUrl}
                alt="업로드된 썸네일 미리보기"
                className="submit-thumbnail-preview-image"
              />
            </div>
            <div className="flex flex-col gap-3 border-t border-slate-200 p-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="min-w-0 flex-1 truncate text-sm text-slate-600">{thumbnailUrl}</p>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setThumbnailUrl("");
                  setUploadError("");
                  setUploadMessage("썸네일이 제거되었습니다. 다시 업로드하거나 직접 URL을 입력할 수 있습니다.");
                }}
              >
                <X className="size-4" />
                제거
              </Button>
            </div>
          </div>
        ) : null}

        <label className="block">
          <span className="mb-1 block text-sm font-medium">썸네일 URL</span>
          <input
            name="thumbnailUrlManual"
            type="url"
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2"
            placeholder="https://example.com/thumbnail.png"
            value={thumbnailUrl}
            onChange={(event) => {
              setThumbnailUrl(event.target.value);
              setUploadError("");
              setUploadMessage("직접 입력한 URL이 제출에 사용됩니다.");
            }}
          />
        </label>

        <input type="hidden" name="thumbnailUrl" value={thumbnailUrl} />

        {uploadError ? <p className="text-sm font-medium text-red-600">{uploadError}</p> : null}
        {!uploadError && uploadMessage ? <p className="text-sm text-slate-600">{uploadMessage}</p> : null}
      </div>

      <label className="block">
        <span className="mb-1 block text-sm font-medium">카테고리</span>
        <select name="category" className="w-full rounded-xl border border-slate-300 px-3 py-2" defaultValue={editableEntry?.category ?? categories[0]} required>
          {categories.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </label>

      <fieldset className="block">
        <legend className="mb-1 block text-sm font-medium">사용 AI 도구</legend>
        <div className="flex flex-wrap gap-2">
          {tools.map((tool) => (
            <label key={tool} className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-3 py-1 text-sm">
              <input type="checkbox" name="aiTools" value={tool} className="size-4" defaultChecked={editableEntry?.aiTools.includes(tool) ?? false} />
              <span>{tool}</span>
            </label>
          ))}
        </div>
        <label className="mt-3 block">
          <span className="mb-1 block text-sm font-medium">기타 AI 툴 (직접 입력)</span>
          <input
            name="aiToolsCustom"
            className="w-full rounded-xl border border-slate-300 px-3 py-2"
            placeholder="예: Midjourney, Sora (쉼표로 구분)"
            defaultValue={customToolsDefault}
          />
        </label>
      </fieldset>

      <label className="block">
        <span className="mb-1 block text-sm font-medium">태그</span>
        <input name="tags" className="w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="생산성, 플래너, AI" defaultValue={editableEntry?.tags.join(", ") ?? ""} />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm font-medium">GitHub URL</span>
          <input name="githubUrl" type="url" className="w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="선택 입력" defaultValue={editableEntry?.githubUrl ?? ""} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">제작 기간(시간)</span>
          <input name="buildHours" type="number" className="w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="예: 12" min="1" defaultValue={editableEntry?.buildHours ?? ""} />
        </label>
      </div>

      </fieldset>

      <Button type="submit" className="w-full" disabled={isUploading || isAdmin}>{editableEntry ? "수정 저장" : "출품 제출"}</Button>
    </form>
  );
}