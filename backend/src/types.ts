export class GitHubWebhookPayload {
  repository?: {
    full_name: string;
  };
  ref?: string;
  after: string;
  head_commit?: {
    message: string;
    author?: {
      name: string;
    };
  };
}

export class AppConfig {
  id: string;
  name: string;
  repo: string;
  branch: string;
  helmChart: string;
  imageRepo?: string | null;
  namespace: string;
}
