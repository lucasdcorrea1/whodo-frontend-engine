import { SxProps } from '@mui/material';

export const brillifyStyles = {
  editorContainer: {
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    bgcolor: 'background.default',
    '& .puck-root': {
      height: '100%',
      width: '100%',
      display: 'flex',
      flexDirection: 'column'
    },
    '& .puck-preview': {
      flex: 1,
      overflow: 'auto',
    },
    '& .puck-iframe': {
      border: 'none',
      width: '100%',
      height: '100%'
    }
  } as SxProps,

  header: {
    py: 2,
    borderBottom: 1,
    borderColor: 'divider',
    zIndex: 1200
  } as SxProps,

  headerContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as SxProps,

  titleContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 2
  } as SxProps,

  editorArea: {
    flex: 1,
    overflow: 'hidden',
    position: 'relative',
    '& #frame-root': {
      backgroundColor: 'red'
    },
    '& .puck-root': {
      height: '100%'
    },
    '& .puck-drop-zone': {
      minHeight: 100,
      border: '2px dashed',
      borderColor: 'divider',
      borderRadius: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      p: 2,
      my: 2,
      transition: 'all 0.2s ease',
      '&:hover': {
        borderColor: 'primary.main',
        bgcolor: 'action.hover'
      }
    },
    '& .puck-drop-zone--active': {
      borderColor: 'primary.main',
      bgcolor: 'action.hover'
    },
    '& .puck-drop-zone--dragging': {
      borderStyle: 'solid',
      borderColor: 'primary.main',
      bgcolor: 'action.selected'
    },
    '& .puck-component': {
      position: 'relative',
      '&:hover': {
        outline: '2px solid',
        outlineColor: 'primary.main'
      }
    },
    '& .puck-component--selected': {
      outline: '2px solid',
      outlineColor: 'primary.main'
    },
    '& .puck-component__label': {
      position: 'absolute',
      top: -24,
      left: 0,
      fontSize: '12px',
      padding: '2px 6px',
      borderRadius: '4px 4px 0 0',
      backgroundColor: 'primary.main',
      color: 'primary.contrastText',
      zIndex: 1
    }
  } as SxProps,

  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh'
  } as SxProps,

  noPageContainer: {
    py: 4,
    textAlign: 'center',
    color: 'text.secondary'
  } as SxProps,

  notFoundContainer: {
    p: 4,
    textAlign: 'center',
    color: 'text.secondary'
  } as SxProps
}; 