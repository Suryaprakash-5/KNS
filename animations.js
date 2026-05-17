/* ══ TRACKING MODAL ══ */
.tracking-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.88);
  backdrop-filter: blur(10px);
  z-index: 5000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.tracking-modal {
  background: var(--black-2);
  border: 1px solid var(--gold-dark);
  border-radius: var(--radius-xl);
  width: 100%;
  max-width: 500px;
  padding: 2rem;
  position: relative;
  box-shadow: 0 30px 80px rgba(0,0,0,0.7), var(--shadow-gold);
  animation: modalPop 0.5s cubic-bezier(0.34,1.56,0.64,1);
}

@keyframes modalPop {
  from { opacity: 0; transform: scale(0.9) translateY(20px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}

.tracking-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--white-05);
  color: var(--white-50);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
  font-size: 0.9rem;
}

.tracking-close:hover {
  background: var(--white-10);
  color: var(--white);
}

.tracking-header {
  margin-bottom: 2rem;
}

.tracking-header h2 {
  font-family: var(--ff-display);
  font-size: 1.6rem;
  margin-bottom: 0.25rem;
}

.order-id {
  font-size: 0.78rem;
  color: var(--gold);
  letter-spacing: 0.1em;
  font-weight: 600;
  font-family: var(--ff-sans);
}

/* Steps */
.tracking-steps {
  display: flex;
  flex-direction: column;
  gap: 0;
  margin-bottom: 2rem;
}

.t-step {
  display: flex;
  align-items: center;
  gap: 1rem;
  position: relative;
  z-index: 1;
}

.t-step-icon {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--black-4);
  border: 2px solid var(--white-10);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  flex-shrink: 0;
  transition: all 0.5s ease;
}

.t-step.active .t-step-icon {
  background: linear-gradient(135deg, var(--gold-dark), var(--gold));
  border-color: var(--gold);
  box-shadow: 0 0 20px rgba(201,168,76,0.5);
  animation: stepPulse 2s ease infinite;
}

@keyframes stepPulse {
  0%, 100% { box-shadow: 0 0 10px rgba(201,168,76,0.4); }
  50% { box-shadow: 0 0 25px rgba(201,168,76,0.7); }
}

.t-step.done .t-step-icon {
  background: rgba(74,222,128,0.2);
  border-color: #4ade80;
}

.t-step-info strong {
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--white-50);
  transition: color 0.5s ease;
}

.t-step.active .t-step-info strong,
.t-step.done .t-step-info strong {
  color: var(--white);
}

.t-step-info span {
  font-size: 0.75rem;
  color: var(--white-30);
}

.t-step.active .t-step-info span { color: var(--gold); }

.t-connector {
  width: 2px;
  height: 28px;
  background: var(--white-10);
  margin-left: 21px;
  transition: background 0.5s ease;
  position: relative;
}

.t-connector.done {
  background: linear-gradient(to bottom, #4ade80, var(--gold-dark));
}

.t-connector.active {
  background: linear-gradient(to bottom, var(--gold-dark), var(--white-10));
}

/* Map */
.tracking-map {
  background: var(--black-3);
  border: 1px solid var(--white-05);
  border-radius: var(--radius);
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  overflow: hidden;
  position: relative;
}

.map-placeholder {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(ellipse at 30% 60%, rgba(201,168,76,0.06) 0%, transparent 60%),
              radial-gradient(ellipse at 80% 30%, rgba(74,222,128,0.04) 0%, transparent 50%);
}

.map-placeholder p {
  font-size: 0.8rem;
  color: var(--white-30);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-weight: 500;
  z-index: 2;
}

.map-dot {
  position: absolute;
  width: 14px;
  height: 14px;
  background: var(--gold);
  border-radius: 50%;
  box-shadow: 0 0 15px rgba(201,168,76,0.8);
  animation: mapMoveDot 4s linear infinite;
  z-index: 3;
}

.map-pulse {
  position: absolute;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid rgba(201,168,76,0.4);
  animation: mapPulseRing 2s ease infinite;
  z-index: 2;
}

.map-route {
  position: absolute;
  left: 15%;
  right: 15%;
  top: 50%;
  height: 2px;
  background: linear-gradient(90deg, rgba(74,222,128,0.6), var(--gold-dark), rgba(201,168,76,0.3));
  border-radius: 1px;
}

@keyframes mapMoveDot {
  0% { left: 15%; top: 50%; transform: translate(0,-50%); }
  50% { left: 55%; top: 40%; transform: translate(0,-50%); }
  100% { left: 85%; top: 50%; transform: translate(-50%,-50%); }
}

@keyframes mapPulseRing {
  0% { opacity: 1; transform: scale(0.5); }
  100% { opacity: 0; transform: scale(2); }
}

/* ETA */
.tracking-eta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--black-3);
  border-radius: var(--radius-sm);
  padding: 1rem 1.25rem;
  border: 1px solid rgba(201,168,76,0.15);
}

.tracking-eta span {
  font-size: 0.8rem;
  color: var(--white-50);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 600;
}

.tracking-eta strong {
  font-family: var(--ff-display);
  font-size: 1.3rem;
  color: var(--gold);
}
