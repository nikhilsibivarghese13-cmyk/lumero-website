'use client';

import Image from 'next/image';

export default function Hero() {
  return (
    <section
      style={{
        background: '#F6F3EE',
        padding: '90px 7%',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '70px',
          flexWrap: 'wrap',
        }}
      >
        {/* LEFT */}

        <div
          style={{
            flex: 1,
            minWidth: '320px',
          }}
        >
          <p
            style={{
              color: '#777',
              letterSpacing: '3px',
              fontSize: 14,
              marginBottom: 18,
              textTransform: 'uppercase',
            }}
          >
            Premium Home Decor
          </p>

          <h1
            style={{
              fontSize: 'clamp(40px,6vw,72px)',
              lineHeight: 1.1,
              color: '#111',
              marginBottom: 24,
              fontWeight: 700,
            }}
          >
            Make Every
            <br />
            Corner Feel
            <br />
            Beautiful.
          </h1>

          <p
            style={{
              color: '#666',
              fontSize: 18,
              lineHeight: 1.8,
              maxWidth: 520,
              marginBottom: 40,
            }}
          >
            Discover carefully selected décor pieces that transform ordinary
            rooms into elegant living spaces. Modern, minimal and made to last.
          </p>

          <div
            style={{
              display: 'flex',
              gap: 18,
              flexWrap: 'wrap',
            }}
          >
            <button
              style={{
                background: '#111',
                color: '#fff',
                padding: '16px 34px',
                borderRadius: 999,
                border: 'none',
                cursor: 'pointer',
                fontSize: 16,
                fontWeight: 600,
                transition: 'all .3s ease',
                boxShadow: '0 12px 30px rgba(0,0,0,.15)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow =
                  '0 18px 40px rgba(0,0,0,.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow =
                  '0 12px 30px rgba(0,0,0,.15)';
              }}
            >
              Shop Collection
            </button>

            <button
              style={{
                background: '#fff',
                color: '#111',
                padding: '16px 34px',
                borderRadius: 999,
                border: '1px solid #ddd',
                cursor: 'pointer',
                fontSize: 16,
                fontWeight: 600,
                transition: 'all .3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#111';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#fff';
                e.currentTarget.style.color = '#111';
              }}
            >
              Explore
            </button>
          </div>
        </div>

        {/* RIGHT */}

        <div
          style={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            minWidth: '320px',
          }}
        >
          <div
            style={{
              background: '#fff',
              borderRadius: 34,
              padding: 24,
              boxShadow: '0 25px 70px rgba(0,0,0,.10)',
              transition: 'all .4s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                'translateY(-8px) scale(1.02)';
              e.currentTarget.style.boxShadow =
                '0 35px 90px rgba(0,0,0,.16)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow =
                '0 25px 70px rgba(0,0,0,.10)';
            }}
          >
            <Image
              src="/hero.png"
              alt="Lumero Home Decor"
              width={650}
              height={650}
              priority
              style={{
                width: '100%',
                maxWidth: 560,
                height: 'auto',
                borderRadius: 24,
                display: 'block',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}