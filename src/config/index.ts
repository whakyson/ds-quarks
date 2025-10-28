/**
 * 🎯 CENTRAL CONFIGURATION EXPORT
 * 
 * Ponto único de exportação de todas as configurações do Design System
 * Importar daqui garante consistência e facilita manutenção
 * 
 * @example
 * import { brandConfig, buttonConfig } from './config';
 */

export { 
  brandConfig, 
  getPrimaryColor, 
  getNeutralColor, 
  getLogoForTheme,
  type BrandConfig,
  type BrandColors,
  type BrandLogos,
} from './brand.config';

export {
  componentsConfig,
  buttonConfig,
  inputConfig,
  cardConfig,
  badgeConfig,
  checkboxConfig,
  dialogConfig,
  allComponentsConfig,
  type ComponentsConfig,
  type ButtonConfig,
  type InputConfig,
  type CardConfig,
} from './components.config';

/**
 * Re-export tudo como um objeto único para uso opcional
 */
import { brandConfig } from './brand.config';
import { allComponentsConfig } from './components.config';

export const designSystemConfig = {
  brand: brandConfig,
  components: allComponentsConfig,
} as const;

export default designSystemConfig;
