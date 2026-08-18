export type Project = {
    slug: string;
    title: string;
    category: string;
    tags: string[];
    description: string;
    role: string;
    technologies: string[];
    problem: string;
    solution: string;
    impact: string;
    image: string;
    imageAlt: string;
    liveUrl?: string;
    githubUrl?: string;
    featured?: boolean;
}

export type JourneyItem = {
    date: string;
    title: string;
    description: string;
}

export type Capability = {
    index: string;
    title: string;
    description: string;
    tags: string[];
};