import React, { ReactElement } from 'react';

import styles from './UserGuide.module.css';

const TRANSLATION_NOTICES: Record<'en' | 'sv', string> = {
  en: 'This translation was generated using artificial intelligence.',
  sv: 'Denna översättning har skapats med hjälp av artificiell intelligens.',
};

type UserGuideTranslationNoticeProps = {
  language: 'en' | 'sv';
};

function UserGuideTranslationNotice({
  language,
}: Readonly<UserGuideTranslationNoticeProps>): ReactElement {
  return (
    <p className={styles['translation-notice']}>
      {TRANSLATION_NOTICES[language]}
    </p>
  );
}

export default UserGuideTranslationNotice;
