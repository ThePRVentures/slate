import { LLMError } from './llm.js';

export const PROJECT_SECTIONS = ['project', 'brief', 'ideas', 'segments', 'evidence', 'weights', 'scores', 'reviews', 'challenges', 'decisions', 'commitment', 'completed'];

// Only business records for the already-authorized project. Never credentials,
// account records, audit logs or another user's private agent conversations.
export function readAgentProject(db, projectId, section = 'project', offset = 0) {
  if (!PROJECT_SECTIONS.includes(section) || !Number.isInteger(offset) || offset < 0 || offset > 1048576) throw new LLMError(400, 'Invalid project section or offset.');
  const project = db.prepare('SELECT id,name,description,objective,status,due_date FROM projects WHERE id=?').get(projectId);
  if (!project) throw new LLMError(404, 'Project not found.');
  const saved = db.prepare('SELECT data,version FROM discovery WHERE project_id=?').get(projectId);
  const value = section === 'project' ? project : saved ? JSON.parse(saved.data)[section] ?? null : null;
  const serialized = JSON.stringify(value);
  const content = serialized.slice(offset, offset + 4500);
  return { section, source: 'saved_project_data_not_independently_verified', version: saved?.version || 0,
    content, offset, nextOffset: offset + content.length < serialized.length ? offset + content.length : null,
    totalCharacters: serialized.length };
}