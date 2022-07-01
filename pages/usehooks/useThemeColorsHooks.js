
import { useContext } from 'react';
import { GlobalContext } from '../../globalContext';

const useThemeColorsHooks = () => {
  const [globalInfo] = useContext(GlobalContext);
  return globalInfo['colors']
}

export default useThemeColorsHooks