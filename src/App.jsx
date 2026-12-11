import React from 'react'
import './App.css'
import Counter from './Counter';
import ToggleText from './ToggleText';
import LikeButton from './LikeButton';
import UserProfile from './UserProfile';
import Student from './Student';
import InputExample from './InputExample';
import SimpleForm from './SimpleForm';
import MultiInputForm from './MultiInputForm';
import AdvancedForm from './AdvancedForm';
import UnControlledForm from './UnControlledForm';
import BasicValidationForm from './BasicValidationForm';
import Todo from './Todo';

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <span className="app-eyebrow">React Playground</span>
          <h1 className="app-title">React State &amp; Forms Showcase</h1>
          <p className="app-subtitle">
            Interactive examples covering useState, object state, controlled inputs, refs, and validation.
          </p>
        </div>
        <div className="app-stats">
          <span className="stat-pill">12 Components</span>
          <span className="stat-pill">React 19</span>
        </div>
      </header>

      <section className="section-block">
        <div className="section-heading">
          <h2 className="section-title">State &amp; Interactive Controls</h2>
          <span className="section-caption">6 components</span>
        </div>
        <div className="components-grid">
          <Counter />
          <ToggleText />
          <LikeButton />
          <UserProfile />
          <Student />
          <InputExample />
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <h2 className="section-title">Forms &amp; Validation</h2>
          <span className="section-caption">6 components</span>
        </div>
        <div className="components-grid">
          <SimpleForm />
          <MultiInputForm />
          <AdvancedForm />
          <UnControlledForm />
          <BasicValidationForm />
          <Todo />
        </div>
      </section>
    </div>
  )
}

export default App;
