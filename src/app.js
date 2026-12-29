const express = require('express');
const cors = require('cors');

const { randomUUID } = require('crypto');

const app = express();

app.use(express.json());
app.use(cors());
// Express 5 leaves req.body undefined when there is no body to parse
app.use((request, response, next) => {
  request.body ??= {};
  next();
});

const repositories = [];

app.get('/repositories', (request, response) => {
  return response.json(repositories);
});

app.post('/repositories', (request, response) => {
  const { title, url, techs } = request.body;

  const repository = {
    id: randomUUID(),
    title,
    url,
    techs,
    likes: 0
  };

  repositories.push(repository);

  return response.json(repository);
});

app.put('/repositories/:id', (request, response) => {

  const { id } = request.params;

  const repository = repositories.find(repo => repo.id === id );

  if (!repository)
    return response.status(400).json({ error: 'Repository not found'});

  const { url, title, techs } = request.body;

  return response.send({...repository, url, title, techs });
});

app.delete('/repositories/:id', (request, response) => {
  const { id } = request.params;

  const repoIndex = repositories.findIndex(repo => repo.id === id);

  if (repoIndex < 0)
    return response.status(400).json({ error: 'Repository not found'});

  repositories.splice(repoIndex, 1);

  return response.status(204).send();

});

app.post('/repositories/:id/like', (request, response) => {
  const { id } = request.params;

  const repository = repositories.find(repository => repository.id === id);

  if (!repository)
    return response.status(400).json({ error: 'Repository not found' });

  repository.likes += 1;
  return response.json(repository);
});

module.exports = app;
