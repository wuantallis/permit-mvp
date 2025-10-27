"use client";

import { z } from "zod";

const createProjectSchema = z.object({
  title: z.string().min(1),
  scope: z.string(),
  jurisdictionId: z.string().uuid(),
  address: z.string()
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;

export type ProjectResponse = {
  id: string;
  title: string;
};

export async function createProject(input: CreateProjectInput): Promise<ProjectResponse> {
  const body = createProjectSchema.parse(input);
  const response = await fetch("/api/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Failed to create project");
  }

  return response.json();
}
