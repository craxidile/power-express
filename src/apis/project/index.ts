import axios from 'axios';

import { apiPrefix, apiKey } from '../../config/constants';
import { Project } from '../../models/project';
import { ProjectSummary } from '../../models/project-summary';
import mockProjects from './mock/projects';
import { portfolioFromProjects } from '../../utils/portfolio';

export const countProjects = async (): Promise<Project[]> => {
  // return Promise.resolve(mockProjects.slice(0, 6));
  const response = await axios.get<Project[]>(`${apiPrefix}/count-projects`, {
    headers: { apiKey },
  });
  const { data } = response;
  return data;
};

export const listLatestProjects = async (): Promise<Project[]> => {
  // return Promise.resolve(mockProjects.slice(0, 6));
  const response = await axios.get<Project[]>(
    `${apiPrefix}/list-latest-projects`,
    {
      headers: { apiKey },
    }
  );
  const { data } = response;
  return data;
};

// One request per visit: several sections of a page need the same list.
let allProjects: Promise<Project[]> | null = null;

export const listProjects = async (): Promise<Project[]> => {
  if (!allProjects) {
    allProjects = axios
      .get<Project[]>(`${apiPrefix}/list-all-projects`, { headers: { apiKey } })
      .then(({ data }) => data);
    allProjects.catch(() => {
      allProjects = null; // try again next time
    });
  }
  return [...(await allProjects)];
};

export const listProjectsByCompletion = async (
  min: number,
  max: number
): Promise<Project[]> => {
  // return Promise.resolve(mockProjects);
  const response = await axios.get<Project[]>(
    `${apiPrefix}/list-projects-by-completion?min=${min}&max=${max}`,
    {
      headers: { apiKey },
    }
  );
  const { data } = response;
  return data;
};

export const listProjectCompletions = async (): Promise<number[]> => {
  // const completionSet = new Set<number>();
  // for (const project of mockProjects) completionSet.add(project.completion);
  // return Promise.resolve(Array.from(completionSet));
  const response = await axios.get<number[]>(
    `${apiPrefix}/list-project-completions`,
    {
      headers: { apiKey },
    }
  );
  const { data } = response;
  return data;
};

export const findProjectById = async (id: number): Promise<Project | null> => {
  // return Promise.resolve(mockProjects.find((p) => p.id === id) ?? null);
  const response = await axios.get<Project | null>(
    `${apiPrefix}/find-project-by-id?id=${id}`,
    {
      headers: { apiKey },
    }
  );
  const { data } = response;
  return data;
};

// Counts come from the project list and project-status.json, not from a server-side total,
// so "in operation" and "installed" can never disagree with the list on the page.
export const findProjectSummary = async (): Promise<ProjectSummary> => {
  const projects = await listProjects();
  const p = portfolioFromProjects(projects);
  return {
    totalProjects: p.operatingSites,
    totalCapacities: p.operatingKWp / 1000,
    installedProjects: p.installedSites,
    installedCapacities: p.installedKWp / 1000,
  };
};
