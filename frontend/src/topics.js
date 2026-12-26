export const TOPICS = [
  { id: 'aws', name: 'AWS', icon: '☁️', blurb: 'Core services, IAM, serverless and networking', from: '#f59e0b', to: '#ef4444' },
  { id: 'linux', name: 'Linux', icon: '🐧', blurb: 'Shell, files, permissions, services and troubleshooting', from: '#10b981', to: '#0ea5e9' },
  { id: 'devops', name: 'DevOps', icon: '🚀', blurb: 'CI/CD, containers, Kubernetes, GitOps and IaC', from: '#8b5cf6', to: '#ec4899' },
]
export const topicById = (id) => TOPICS.find((t) => t.id === id) || TOPICS[0]
export const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']
