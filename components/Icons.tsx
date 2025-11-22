import React from 'react';
import { 
  Cloud, 
  Battery, 
  BatteryMedium, 
  BatteryWarning, 
  Rocket, 
  Anvil, 
  Music, 
  Footprints, 
  MessageCircleHeart, 
  MoonStar, 
  Trash2, 
  PartyPopper, 
  Gamepad2, 
  Dice5, 
  Mic2, 
  Gift, 
  Users, 
  Scissors,
  Candy
} from 'lucide-react';

export const IconCloud = () => <Cloud size={120} className="text-morandi-sage" strokeWidth={1.5} />;
export const IconBatteryFull = () => <Battery size={64} className="text-green-600" />;
export const IconBatteryMed = () => <BatteryMedium size={64} className="text-yellow-500" />;
export const IconBatteryLow = () => <BatteryWarning size={64} className="text-red-500" />;

export const IconGoodStress = () => <Rocket size={80} className="text-morandi-yellowDark" />;
export const IconBadStress = () => <Anvil size={80} className="text-gray-600" />;

export const IconMusic = () => <Music size={48} className="text-morandi-sage" />;
export const IconRun = () => <Footprints size={48} className="text-morandi-yellowDark" />;
export const IconTalk = () => <MessageCircleHeart size={48} className="text-pink-400" />;
export const IconSleep = () => <MoonStar size={48} className="text-indigo-400" />;

export const IconTrash = () => <Trash2 size={100} className="text-gray-500" />;

export const IconParty = () => <PartyPopper size={80} className="text-orange-500" />;
export const IconGame = () => <Gamepad2 size={40} className="text-purple-500 opacity-50" />;
export const IconDice = () => <Dice5 size={40} className="text-blue-500 opacity-50" />;

export const IconShare = () => <Mic2 size={60} className="text-blue-500" />;
export const IconGift = () => <Gift size={60} className="text-pink-500" />;
export const IconHelp = () => <Users size={60} className="text-orange-500" />;

export const IconTear = () => <Scissors size={80} className="text-white" />;
export const IconCandy = () => <Candy size={40} className="text-pink-200" />;
