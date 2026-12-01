import { ElementType, memo } from 'react'
import InlineTags from './cells/inline-tags'
import OwnerCell from './cells/owner-cell'
import LastUpdatedCell from './cells/last-updated-cell'
import ActionsCell from './cells/actions-cell'
import ActionsDropdown from '../dropdown/actions-dropdown'
import { getOwnerName } from '../../util/project'
import { Project } from '../../../../../../types/project/dashboard/api'
import { ProjectCheckbox } from './project-checkbox'
import { ProjectListOwnerName } from '@/features/project-list/components/table/project-list-owner-name'
import importOverleafModules from '../../../../../macros/import-overleaf-module.macro'

// modules may add a column after the title (LaTeXium: AI access); each module
// exports Header, Cell (desktop) and CompactInfo (the phone layout's info line)
const projectListColumns = importOverleafModules('projectListColumns') as {
  import: {
    Cell: ElementType
    CompactInfo?: ElementType
  }
}[]

type ProjectListTableRowProps = {
  project: Project
  selected: boolean
}
function ProjectListTableRow({ project, selected }: ProjectListTableRowProps) {
  const ownerName = getOwnerName(project)

  return (
    <tr className={selected ? 'table-active' : undefined}>
      <td className="dash-cell-checkbox d-none d-md-table-cell">
        <ProjectCheckbox projectId={project.id} projectName={project.name} />
      </td>
      <td className="dash-cell-name">
        <a href={`/project/${project.id}`} translate="no">
          {project.name}
        </a>{' '}
        <InlineTags className="d-none d-md-inline" projectId={project.id} />
      </td>
      <td className="dash-cell-date-owner pb-0 d-md-none">
        <LastUpdatedCell project={project} />
        {ownerName ? <ProjectListOwnerName ownerName={ownerName} /> : null}
        {projectListColumns.map(({ import: { CompactInfo } }, index) =>
          CompactInfo ? <CompactInfo key={index} project={project} /> : null
        )}
      </td>
      {projectListColumns.map(({ import: { Cell } }, index) => (
        <td key={index} className="dash-cell-extra d-none d-md-table-cell">
          <Cell project={project} />
        </td>
      ))}
      <td className="dash-cell-owner d-none d-md-table-cell">
        <OwnerCell project={project} />
      </td>
      <td className="dash-cell-date d-none d-md-table-cell">
        <LastUpdatedCell project={project} />
      </td>
      <td className="dash-cell-tag pt-0 d-md-none">
        <InlineTags projectId={project.id} />
      </td>
      <td className="dash-cell-actions">
        <div className="d-none d-lg-block">
          <ActionsCell project={project} />
        </div>
        <div className="d-lg-none">
          <ActionsDropdown project={project} />
        </div>
      </td>
    </tr>
  )
}
export default memo(ProjectListTableRow)
