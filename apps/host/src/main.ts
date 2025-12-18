import { environment } from './environments/environments';
import { registerRemotes } from '@module-federation/enhanced/runtime';

if (environment.production) {
  import('./bootstrap').catch((err) => console.error(err));
} else {
  fetch('/module-federation.manifest.json')
    .then((res) => res.json())
    .then((remotes: Record<string, string>) =>
      Object.entries(remotes).map(([name, entry]) => ({ name, entry }))
    )
    .then((remotes) => registerRemotes(remotes))
    .then(() => import('./bootstrap'))
    .catch((err) => console.error(err));
}
