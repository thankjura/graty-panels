package ru.slie.luna.plugins.graty.panel;

import jakarta.transaction.Transactional;
import org.springframework.stereotype.Component;
import ru.slie.luna.db.SearchResultImpl;
import ru.slie.luna.db.filter.Filters;
import ru.slie.luna.db.query.DeleteResult;
import ru.slie.luna.db.query.FindOptions;
import ru.slie.luna.db.query.Query;
import ru.slie.luna.exception.ValidateException;
import ru.slie.luna.issue.IssueContext;
import ru.slie.luna.issue.SearchService;
import ru.slie.luna.issue.field.FieldManager;
import ru.slie.luna.issue.query.QueryParser;
import ru.slie.luna.locale.I18nResolver;
import ru.slie.luna.plugins.graty.db.PanelEntity;
import ru.slie.luna.plugins.graty.db.PanelRenderEntity;
import ru.slie.luna.plugins.graty.rest.admin.request.PanelRequest;
import ru.slie.luna.regolith.ActiveDocManager;
import ru.slie.luna.search.SearchResult;
import ru.slie.luna.user.User;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.json.JsonMapper;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

@Component
@Transactional
public class PanelManager {
    private final ActiveDocManager activeDocManager;
    private final I18nResolver i18n;
    private final FieldManager fieldManager;
    private final SearchService searchService;

    public PanelManager(ActiveDocManager activeDocManager,
                        I18nResolver i18n,
                        FieldManager fieldManager,
                        SearchService searchService) {
        this.activeDocManager = activeDocManager;
        this.i18n = i18n;
        this.fieldManager = fieldManager;
        this.searchService = searchService;
    }

    private Panel wrap(PanelEntity entity) {
        return new Panel(entity, fieldManager);
    }

    private Optional<Panel> wrapNullable(PanelEntity entity) {
        if (entity == null) {
            return Optional.empty();
        }

        return Optional.of(wrap(entity));
    }

    /**
     * @return render entity or null when renderId is null
     * @throws ValidateException when the render does not exist
     */
    private PanelRenderEntity findRender(Long renderId) throws ValidateException {
        if (renderId == null) {
            return null;
        }

        PanelRenderEntity render = activeDocManager.getById(PanelRenderEntity.class, renderId);
        if (render == null) {
            throw new ValidateException("render", i18n.getText("graty.field.render.not_found"));
        }
        return render;
    }

    private void validate(User user, PanelEntity entity) throws ValidateException {
        ValidateException exception = new ValidateException();
        if (entity.getName() == null || entity.getName().isEmpty()) {
            exception.addError("name", i18n.getText("graty.field.name.required"));
        }

        if (entity.getRender() == null) {
            exception.addError("render", i18n.getText("graty.field.render.required"));
        }

        if (entity.getQs() != null && !entity.getQs().isBlank()) {
            QueryParser.ParseResult result = searchService.parseQuery(user, entity.getQs(), true);
            if (!result.isValid()) {
                exception.addError("qs", result.getErrorMessage());
            }
        }

        exception.raise();
    }

    public Optional<Panel> getById(Long id) {
        return wrapNullable(activeDocManager.getById(PanelEntity.class, id));
    }

    public List<Panel> getForContext(IssueContext issueContext) {
        FindOptions option = new FindOptions().sort("priority");
        return activeDocManager.query(PanelEntity.class)
                       .filter(Filters.eq("projectIds", issueContext.getProjectId()),
                               Filters.eq("issueTypeIds", issueContext.getIssueTypeId()))
                       .list(option)
                       .stream()
                       .map(this::wrap)
                       .toList();
    }

    public boolean hasForContext(IssueContext context) {
        return activeDocManager.query(PanelEntity.class)
                       .filter(Filters.eq("projectIds", context.getProjectId()),
                               Filters.eq("issueTypeIds", context.getIssueTypeId()))
                       .count() > 0;
    }

    public SearchResult<Panel> search(PanelSearchParams params) {
        Query<PanelEntity> query = activeDocManager.query(PanelEntity.class);
        if (params.term() != null && !params.term().isEmpty()) {
            query.filter(Filters.or(
                    Filters.like("name", params.term(), true),
                    Filters.like("displayName", params.term(), true)
            ));
        }

        if (params.projectIds() != null && !params.projectIds().isEmpty()) {
            query.filter(Filters.in("projectIds", params.projectIds()));
        }

        if (params.issueTypeIds() != null && !params.issueTypeIds().isEmpty()) {
            query.filter(Filters.in("issueTypeIds", params.issueTypeIds()));
        }

        FindOptions options = new FindOptions().sort("priority").skip(params.getSkip()).limit(params.getLimit());
        return new SearchResultImpl<>(query, params, options, this::wrap);
    }

    public Panel create(User author, PanelRequest request) throws ValidateException {
        PanelEntity entity = new PanelEntity(author.getId(),
                request.getName(),
                request.getDescription(),
                request.getDisplayName(),
                request.getQs(),
                request.getPriority());
        entity.setProjectIds(request.getProjectIds());
        entity.setIssueTypeIds(request.getIssueTypeIds());
        entity.setRender(findRender(request.getRenderId()));
        entity.setDisabled(Boolean.TRUE.equals(request.getDisabled()));
        validate(author, entity);
        activeDocManager.save(entity);
        return wrap(entity);
    }

    public void update(User updater, Panel panel, PanelRequest request) throws ValidateException {
        PanelEntity entity = activeDocManager.getById(PanelEntity.class, panel.getId());
        if (entity == null) {
            return;
        }

        entity.setName(request.getName());
        entity.setDisplayName(request.getDisplayName());
        entity.setQs(request.getQs());
        entity.setPriority(request.getPriority());
        entity.setProjectIds(request.getProjectIds());
        entity.setIssueTypeIds(request.getIssueTypeIds());
        entity.setRender(findRender(request.getRenderId()));
        if (request.getDisabled() != null) {
            entity.setDisabled(request.getDisabled());
        }
        entity.setUpdaterId(updater.getId());
        entity.setUpdated(LocalDateTime.now());
        validate(updater, entity);
        activeDocManager.save(entity);
        panel.update(entity, fieldManager);
    }

    public void patch(User updater, Panel panel, Map<String, Object> request) throws ValidateException {
        PanelEntity entity = activeDocManager.getById(PanelEntity.class, panel.getId());
        if (entity == null) {
            return;
        }

        JsonMapper mapper = new JsonMapper();

        for (Map.Entry<String, Object> entry : request.entrySet()) {
            switch (entry.getKey()) {
                case "name" -> entity.setName(mapper.convertValue(entry.getValue(), String.class));
                case "displayName" -> entity.setDisplayName(mapper.convertValue(entry.getValue(), String.class));
                case "qs" -> entity.setQs(mapper.convertValue(entry.getValue(), String.class));
                case "priority" -> entity.setPriority(mapper.convertValue(entry.getValue(), Integer.class));
                case "issueTypeIds" -> entity.setIssueTypeIds(mapper.convertValue(entry.getValue(), new TypeReference<>() {}));
                case "projectIds" -> entity.setProjectIds(mapper.convertValue(entry.getValue(), new TypeReference<>() {}));
                case "disabled" -> entity.setDisabled(mapper.convertValue(entry.getValue(), Boolean.class));
                case "renderId" -> entity.setRender(findRender(mapper.convertValue(entry.getValue(), Long.class)));
            }
        }

        entity.setUpdaterId(updater.getId());
        entity.setUpdated(LocalDateTime.now());
        validate(updater, entity);
        activeDocManager.save(entity);
        panel.update(entity, fieldManager);
    }

    /**
     * Binds panels with the given names to the project.
     *
     * @return names of panels that were found in this system
     */
    public Set<String> addProjectToPanels(Collection<String> panelNames, Long projectId) {
        if (panelNames.isEmpty()) {
            return Set.of();
        }

        Set<String> found = new HashSet<>();
        List<PanelEntity> changed = new ArrayList<>();
        for (PanelEntity entity : activeDocManager.query(PanelEntity.class).filter(Filters.in("name", panelNames)).list()) {
            found.add(entity.getName());
            if (!entity.getProjectIds().contains(projectId)) {
                Set<Long> projectIds = new HashSet<>(entity.getProjectIds());
                projectIds.add(projectId);
                entity.setProjectIds(projectIds);
                changed.add(entity);
            }
        }

        if (!changed.isEmpty()) {
            activeDocManager.saveAll(changed);
        }
        return found;
    }

    /**
     * Unbinds all panels from the project.
     */
    public void removeProjectFromPanels(Long projectId) {
        List<PanelEntity> changed = new ArrayList<>();
        for (PanelEntity entity : activeDocManager.query(PanelEntity.class).filter(Filters.eq("projectIds", projectId)).list()) {
            Set<Long> projectIds = new HashSet<>(entity.getProjectIds());
            projectIds.remove(projectId);
            entity.setProjectIds(projectIds);
            changed.add(entity);
        }

        if (!changed.isEmpty()) {
            activeDocManager.saveAll(changed);
        }
    }

    public DeleteResult delete(Panel panel) {
        return activeDocManager.delete(PanelEntity.class, panel.getId());
    }
}
