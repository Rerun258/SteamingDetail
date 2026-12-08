"use client";

import { useState } from "react";
import { createClient } from "../../../lib/supabase/client";

const BUCKET = "site-images";
const MAX_MB = 10;

export default function UploadProjectPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [inputKey, setInputKey] = useState(0); // changing this clears the file input
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!title.trim()) {
      setError("Enter a project title.");
      return;
    }
    if (files.length === 0) {
      setError("Choose at least one photo.");
      return;
    }
    const tooBig = files.find((f) => f.size > MAX_MB * 1024 * 1024);
    if (tooBig) {
      setError(`${tooBig.name} is larger than ${MAX_MB} MB.`);
      return;
    }

    setBusy(true);
    const supabase = createClient();

    // The project's id doubles as its storage folder name, so two projects
    // with the same title can never collide.
    const projectId = crypto.randomUUID();
    const uploadedPaths: string[] = [];

    async function cleanup() {
      if (uploadedPaths.length > 0) {
        await supabase.storage.from(BUCKET).remove(uploadedPaths);
      }
    }

    for (const file of files) {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const path = `projects/${projectId}/${Date.now()}-${safeName}`;

      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(path, file, { contentType: file.type, upsert: false });

      if (uploadError) {
        await cleanup();
        setError(`Upload failed for ${file.name}: ${uploadError.message}`);
        setBusy(false);
        return;
      }
      uploadedPaths.push(path);
    }

    const { error: insertError } = await supabase.from("projects").insert({
      id: projectId,
      title: title.trim(),
      description: description.trim() || null,
      photo_paths: uploadedPaths,
    });

    if (insertError) {
      // Don't leave orphaned photos behind if the project row didn't save.
      await cleanup();
      setError(`Could not save the project: ${insertError.message}`);
      setBusy(false);
      return;
    }

    setSuccess(`Saved "${title.trim()}" with ${uploadedPaths.length} photo(s).`);
    setTitle("");
    setDescription("");
    setFiles([]);
    setInputKey((k) => k + 1);
    setBusy(false);
  }

  return (
    <main style={{ maxWidth: 560 }}>
      <h1>Upload project</h1>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
      >
        <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          Title
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Kitchen remodel"
            style={{ padding: "0.5rem" }}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          Description (optional)
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            style={{ padding: "0.5rem" }}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          Photos
          <input
            key={inputKey}
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
          />
        </label>

        {files.length > 0 && (
          <ul style={{ margin: 0 }}>
            {files.map((f) => (
              <li key={f.name + f.size}>{f.name}</li>
            ))}
          </ul>
        )}

        {error && (
          <p role="alert" style={{ color: "#b00020", margin: 0 }}>
            {error}
          </p>
        )}
        {success && (
          <p role="status" style={{ color: "#1b7f3b", margin: 0 }}>
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          style={{ padding: "0.6rem", cursor: busy ? "default" : "pointer" }}
        >
          {busy ? "Uploading..." : "Save project"}
        </button>
      </form>
    </main>
  );
}