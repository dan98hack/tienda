const FlowersAnimation = () => (
  <div style={{ width: '100%', display: 'flex', justifyContent: 'center', margin: '32px 0' }}>
    <svg width="320" height="80" viewBox="0 0 320 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g>
        <circle cx="40" cy="40" r="20" fill="#FFD700">
          <animate attributeName="r" values="20;24;20" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="80" cy="40" r="16" fill="#FF69B4">
          <animate attributeName="r" values="16;20;16" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="120" cy="40" r="18" fill="#90EE90">
          <animate attributeName="r" values="18;22;18" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="160" cy="40" r="14" fill="#87CEEB">
          <animate attributeName="r" values="14;18;14" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="200" cy="40" r="20" fill="#FFA500">
          <animate attributeName="r" values="20;24;20" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="240" cy="40" r="16" fill="#FF69B4">
          <animate attributeName="r" values="16;20;16" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="280" cy="40" r="18" fill="#90EE90">
          <animate attributeName="r" values="18;22;18" dur="2s" repeatCount="indefinite" />
        </circle>
      </g>
    </svg>
  </div>
);

export default FlowersAnimation;
