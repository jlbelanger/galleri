export const galleriUrl = (id) => {
	if (!Cypress.expose('enable_rewrites')) {
		return `/?folder=${id}`;
	}
	return `/${id.replace(/^\/+/, '')}`;
};

export const galleriAbsoluteUrl = (id) => {
	if (!Cypress.expose('enable_rewrites')) {
		if (id === '/') {
			return `${window.location.origin}/`;
		}
		return `${window.location.origin}/?folder=${id}`;
	}
	return `${window.location.origin}/${id.replace(/^\/+/, '')}`;
};
