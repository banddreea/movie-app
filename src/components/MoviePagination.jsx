import { Box, Pagination } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

export default function MoviePagination ({ currentPage, totalPages, onPageChange }) {
  const theme = useTheme();
  const mdDown = useMediaQuery(theme.breakpoints.down('md'));  
  const mdUp = useMediaQuery(theme.breakpoints.up('md')); 
  const smDown = useMediaQuery(theme.breakpoints.down('sm'));
  const buttonSize = smDown ? 'small' : 'large'

  return (
    <Box sx={{display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', marginTop: { xs: '30px', sm: '50px'}, marginBottom: '20px'}}> 
      <Pagination 
        count={totalPages}
        page={currentPage}
        onChange={onPageChange}
        showFirstButton={mdUp}
        showLastButton={mdUp}
        variant='outlined' 
        color='primary'
        size={buttonSize}
        siblingCount={mdDown ? 0 : 1} 
        boundaryCount={mdDown ? 1 : 1} 
        sx={{ 
          '& .MuiPaginationItem-root': {margin: '0 8px'},
          '.MuiPaginationItem-root.Mui-selected': { backgroundColor: 'rgba(42, 113, 226, 0.08)' }
        }}
      />
    </Box>
  )
}
