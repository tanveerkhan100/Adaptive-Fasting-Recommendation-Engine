import React, { useState } from 'react';
import './App.css';

export default function AdaptiveFastingEngine() {
  const [goal, setGoal] = useState('weightLoss');
  const [avgFasting, setAvgFasting] = useState('');
  const [consistency, setConsistency] = useState('medium');
  const [hunger, setHunger] = useState('manageable');
  const [energy, setEnergy] = useState('okay');
  const [sleepQuality, setSleepQuality] = useState('average');
  const [activity, setActivity] = useState('moderate');

  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const inputBase =
    'w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-sm';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    const fastingHours = Number(avgFasting);
    if (!fastingHours || fastingHours < 10 || fastingHours > 24) {
      setError('Enter a realistic fasting average (10–24 hours).');
      return;
    }

    const zone = classifyFastingPattern({
      fastingHours,
      consistency,
      hunger,
      energy,
      sleepQuality,
      activity,
    });

    const recommendations = buildRecommendations(zone, {
      goal,
      fastingHours,
      consistency,
      hunger,
      energy,
      sleepQuality,
      activity,
    });

    setResult({ zone, recommendations });
  };

  // ⭐ Logic: classify fasting profile
  const classifyFastingPattern = ({
    fastingHours,
    consistency,
    hunger,
    energy,
    sleepQuality,
    activity,
  }) => {
    let score = 0;

    // Fasting duration
    if (fastingHours < 12) score += 1;
    else if (fastingHours <= 14) score += 2;
    else if (fastingHours <= 18) score += 4;
    else score += 6;

    // Consistency
    if (consistency === 'low') score += 1;
    else if (consistency === 'medium') score += 3;
    else score += 5;

    // Hunger difficulty
    if (hunger === 'manageable') score += 1;
    else if (hunger === 'moderate') score += 3;
    else score += 5;

    // Energy levels
    if (energy === 'great') score += 0;
    else if (energy === 'okay') score += 2;
    else score += 5;

    // Sleep quality
    if (sleepQuality === 'good') score += 0;
    else if (sleepQuality === 'average') score += 2;
    else score += 5;

    // Activity
    if (activity === 'low') score += 1;
    else if (activity === 'moderate') score += 2;
    else score += 4;

    // Categories
    if (score <= 8)
      return {
        level: 'light',
        label: 'Light Fasting Profile',
        description:
          'Your fasting hours are gentle and sustainable. Ideal for metabolic flexibility and energy balance.',
      };

    if (score <= 16)
      return {
        level: 'balanced',
        label: 'Balanced Fasting Profile',
        description:
          "You're fasting enough for benefits while maintaining overall stability. You're in a great middle zone.",
      };

    if (score <= 24)
      return {
        level: 'intensive',
        label: 'Intensive Fasting Profile',
        description:
          'Your fasting routine is strong but may push your energy, hunger, or sleep at times. Some adjustments may help.',
      };

    return {
      level: 'aggressive',
      label: 'Aggressive Fasting Profile',
      description:
        "Your fasting style is intense and potentially stressing the body. It's recommended to build stability before pushing further.",
    };
  };

  // ⭐ Logic: adaptive recommendations
  const buildRecommendations = (zone, inputs) => {
    const tips = [];

    const {
      goal,
      fastingHours,
      consistency,
      hunger,
      energy,
      sleepQuality,
      activity,
    } = inputs;

    // Goal-specific adjustments
    if (goal === 'weightLoss') {
      tips.push(
        'Include a high-protein first meal to reduce cravings and stabilize energy.'
      );
      tips.push('Focus on whole-food carbs to keep hunger manageable.');
    }

    if (goal === 'muscleGain') {
      tips.push(
        'Ensure 2–3 high-protein meals in your eating window to support lean mass.'
      );
      tips.push(
        'If lifting heavy, avoid fasting longer than 16 hours consistently.'
      );
    }

    if (goal === 'longevity') {
      tips.push('Aim for 14–16 hour fasts most days with plant-forward meals.');
      tips.push(
        'Keep sleep quality as a priority—longevity gains depend on recovery.'
      );
    }

    // Hunger adjustments
    if (hunger === 'intense') {
      tips.push(
        'Increase fiber + protein at your last meal. Consider electrolytes in the fasted state.'
      );
    }

    // Energy adjustments
    if (energy === 'low') {
      tips.push(
        'Try reducing your fasting window by 1–2 hours for a week and reassess.'
      );
    }

    // Sleep adjustments
    if (sleepQuality === 'poor') {
      tips.push(
        'Avoid fasting past 18 hours regularly—excess long fasts can disrupt sleep.'
      );
      tips.push(
        'Add a small protein + fiber evening meal if you sleep hungry.'
      );
    }

    // Activity level
    if (activity === 'high' && fastingHours > 16) {
      tips.push(
        'For high activity, fuel with carbs + protein before or after training. Long fasts may reduce performance.'
      );
    }

    // Zone-based tips
    if (zone.level === 'light') {
      tips.push('Consistency matters more than pushing long fasts.');
    }

    if (zone.level === 'intensive') {
      tips.push(
        'Cycle your fasting: 2–3 long days per week, others kept around 14 hours.'
      );
    }

    if (zone.level === 'aggressive') {
      tips.push(
        'Reduce fasting to 14–16 hours temporarily to stabilize hunger, mood, and sleep.'
      );
    }

    tips.push(
      'This tool is educational and does not diagnose medical conditions.'
    );

    return tips;
  };

  return (
    <div className='max-w-md h-fit mx-auto bg-white p-6 rounded-xl shadow mt-10'>
      <h2 className='text-2xl font-semibold text-center mb-2'>
        Adaptive Fasting Recommendation Engine
      </h2>
      <p className='text-gray-500 text-sm text-center mb-5'>
        Get personalized fasting adjustments based on your goals and patterns.
      </p>

      <form onSubmit={handleSubmit} className='space-y-4'>
        {/* Goal */}
        <div>
          <label className='text-sm font-medium'>Your Main Goal</label>
          <select
            className={inputBase}
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          >
            <option value='weightLoss'>Weight Loss</option>
            <option value='muscleGain'>Muscle Gain</option>
            <option value='longevity'>Longevity</option>
            <option value='energy'>Better Daily Energy</option>
          </select>
        </div>

        {/* Fasting hours */}
        <div>
          <label className='text-sm font-medium'>Average Fasting Hours</label>
          <input
            className={inputBase}
            type='number'
            placeholder='e.g. 16'
            value={avgFasting}
            onChange={(e) => setAvgFasting(e.target.value)}
          />
        </div>

        {/* Consistency */}
        <div>
          <label className='text-sm font-medium'>Fasting Consistency</label>
          <select
            className={inputBase}
            value={consistency}
            onChange={(e) => setConsistency(e.target.value)}
          >
            <option value='low'>Low (1–3 days/week)</option>
            <option value='medium'>Medium (3–5 days/week)</option>
            <option value='high'>High (6–7 days/week)</option>
          </select>
        </div>

        {/* Hunger */}
        <div>
          <label className='text-sm font-medium'>Hunger Pattern</label>
          <select
            className={inputBase}
            value={hunger}
            onChange={(e) => setHunger(e.target.value)}
          >
            <option value='manageable'>Manageable</option>
            <option value='moderate'>Moderate</option>
            <option value='intense'>Intense</option>
          </select>
        </div>

        {/* Energy */}
        <div>
          <label className='text-sm font-medium'>Daily Energy Levels</label>
          <select
            className={inputBase}
            value={energy}
            onChange={(e) => setEnergy(e.target.value)}
          >
            <option value='great'>Great</option>
            <option value='okay'>Okay</option>
            <option value='low'>Low</option>
          </select>
        </div>

        {/* Sleep */}
        <div>
          <label className='text-sm font-medium'>Sleep Quality</label>
          <select
            className={inputBase}
            value={sleepQuality}
            onChange={(e) => setSleepQuality(e.target.value)}
          >
            <option value='good'>Good</option>
            <option value='average'>Average</option>
            <option value='poor'>Poor</option>
          </select>
        </div>

        {/* Activity */}
        <div>
          <label className='text-sm font-medium'>Activity Level</label>
          <select
            className={inputBase}
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
          >
            <option value='low'>Low</option>
            <option value='moderate'>Moderate</option>
            <option value='high'>High / Athletic</option>
          </select>
        </div>

        <button
          type='submit'
          className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg text-sm transition'
        >
          Get Fasting Recommendations
        </button>
      </form>

      {error && (
        <p className='bg-red-100 text-red-600 p-3 rounded-lg text-sm mt-4'>
          {error}
        </p>
      )}

      {result && (
        <div className='bg-gray-50 p-4 rounded-lg mt-6 shadow-inner'>
          <div className='flex justify-between items-center mb-2'>
            <h3 className='text-lg font-medium'>
              Your Fasting Profile: {result.zone.label}
            </h3>
          </div>

          <p className='text-sm text-gray-700 mb-2'>
            {result.zone.description}
          </p>

          <h4 className='text-sm font-semibold mt-3 mb-1'>
            Adaptive Recommendations:
          </h4>

          <ul className='list-disc list-inside text-sm text-gray-700 space-y-1'>
            {result.recommendations.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
