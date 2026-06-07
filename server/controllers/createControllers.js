/**
 * Converts service or validation errors into a consistent JSON response.
 * @param {import('express').Response} response Express response.
 * @param {Error & { issues?: unknown[]; name?: string }} error Service error.
 */
function handleError(response, error) {
  const status = error.name === 'ZodError' ? 400 : 400;
  response.status(status).json({ message: error.message, issues: error.issues || [] });
}

/**
 * Creates controller functions from service instances.
 * Controllers receive HTTP requests, delegate business rules to services and
 * return serialized responses.
 * @param {object} dependencies Service dependency container.
 * @returns {object} Grouped controllers for API routes.
 */
export function createControllers({ authService, publicationService, userService, reportService, contactService, statsService }) {
  return {
    auth: {
      login: (request, response) => {
        try {
          response.json(authService.login(request.body));
        } catch (error) {
          handleError(response, error);
        }
      },
      register: (request, response) => {
        try {
          response.status(201).json(authService.register(request.body));
        } catch (error) {
          handleError(response, error);
        }
      }
    },
    publications: {
      list: (request, response) => {
        const includeBlocked = request.query.includeBlocked === 'true';
        response.json(publicationService.list({ includeBlocked, ownerId: request.query.ownerId, query: request.query.q }));
      },
      detail: (request, response) => {
        try {
          response.json(publicationService.findById(request.params.id, request.query.includeBlocked === 'true'));
        } catch (error) {
          handleError(response, error);
        }
      },
      create: (request, response) => {
        try {
          response.status(201).json(publicationService.create(request.body));
        } catch (error) {
          handleError(response, error);
        }
      },
      status: (request, response) => {
        try {
          response.json(publicationService.changeStatus(request.params.id, request.body.status));
        } catch (error) {
          handleError(response, error);
        }
      },
      view: (request, response) => {
        try {
          response.json(publicationService.addView(request.params.id));
        } catch (error) {
          handleError(response, error);
        }
      },
      summary: (request, response) => {
        response.json(publicationService.summary(request.query.ownerId));
      },
      blocked: (_request, response) => {
        response.json(publicationService.blocked());
      }
    },
    users: {
      list: (_request, response) => {
        response.json(userService.list());
      },
      profile: (request, response) => {
        try {
          response.json(userService.profile(request.params.id));
        } catch (error) {
          handleError(response, error);
        }
      },
      updateProfile: (request, response) => {
        try {
          response.json(userService.updateProfile(request.params.id, request.body));
        } catch (error) {
          handleError(response, error);
        }
      },
      status: (request, response) => {
        try {
          response.json(userService.changeStatus(request.params.id, request.body.status));
        } catch (error) {
          handleError(response, error);
        }
      }
    },
    reports: {
      available: (request, response) => {
        response.json(reportService.available(request.query.ownerId || 'u-1'));
      },
      monthly: (request, response) => {
        response.json(reportService.monthly(request.query.ownerId || 'u-1', request.query.month || 'Junio'));
      },
      download: (request, response) => {
        const report = reportService.monthly(request.query.ownerId || 'u-1', request.params.month);
        response.setHeader('Content-Type', 'text/csv; charset=utf-8');
        response.setHeader('Content-Disposition', `attachment; filename=reporte-${request.params.month}.csv`);
        response.send(report.toCsv());
      }
    },
    contact: {
      list: (request, response) => {
        response.json(contactService.listMessages({
          query: request.query.q,
          status: request.query.status,
          type: request.query.type
        }));
      },
      send: (request, response) => {
        try {
          response.status(201).json(contactService.sendMessage(request.body));
        } catch (error) {
          handleError(response, error);
        }
      },
      status: (request, response) => {
        try {
          response.json(contactService.changeMessageStatus(request.params.id, request.body.status));
        } catch (error) {
          handleError(response, error);
        }
      },
      resolution: (request, response) => {
        try {
          response.json(contactService.resolveMessage(request.params.id, request.body));
        } catch (error) {
          handleError(response, error);
        }
      },
      subscribe: (request, response) => {
        try {
          response.status(201).json(contactService.subscribe(request.body.email));
        } catch (error) {
          handleError(response, error);
        }
      }
    },
    stats: {
      summary: (_request, response) => {
        response.json(statsService.summary());
      }
    }
  };
}
