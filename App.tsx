/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import DinoGame from './components/DinoGame';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-game-bg text-game-text font-press-start">
      <h1 className="text-2xl md:text-4xl mb-6 text-center text-game-text drop-shadow-[0_0_10px_rgba(56,189,248,0.8)] uppercase">
        Neon Jump
      </h1>
      <DinoGame />
    </div>
  );
};

export default App;