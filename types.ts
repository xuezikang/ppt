export enum SlideType {
  COVER = 'COVER',
  CHECK_IN = 'CHECK_IN',
  SCIENCE_STRESS = 'SCIENCE_STRESS',
  SCIENCE_TIPS = 'SCIENCE_TIPS',
  INTERACTION = 'INTERACTION',
  GAME_INTRO = 'GAME_INTRO',
  GAME_CHOICE = 'GAME_CHOICE',
  RITUAL = 'RITUAL',
  ENDING = 'ENDING'
}

export interface SlideProps {
  isActive: boolean;
}