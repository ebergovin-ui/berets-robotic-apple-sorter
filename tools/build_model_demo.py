"""Extract the existing Three.js viewer engine; no npm or network required."""
from pathlib import Path

root = Path(__file__).resolve().parents[1]
source = root / 'software/flask_app/static/digital_twin/viewer.bundle.js'
prefix = source.read_text(encoding='utf-8').split('  // work/cad_import_20260802/digital_twin_preview/viewer.js')[0]
assert 'var ca2 = class' in prefix and 'var GLTFLoader' in prefix
exports = '''
window.BERETS3D={WebGLRenderer:ca2,Scene:la,Group:ra,Vector3:Ks,Box3:Ri,
PerspectiveCamera:Kn,Color:Qr,AmbientLight:Uc,HemisphereLight:Cc,
DirectionalLight:Wc,GridHelper:vd,MeshLambertMaterial:Wl,
OrbitControls,GLTFLoader,DoubleSide:p,SRGBColorSpace:Ze,ACESFilmicToneMapping:et};
})();
/** @license Copyright 2010-2025 Three.js Authors. SPDX-License-Identifier: MIT */
'''
target = root / 'demo/vendor/three-viewer.bundle.js'
target.parent.mkdir(parents=True, exist_ok=True)
target.write_text(prefix + exports, encoding='utf-8')
print('Built demo/vendor/three-viewer.bundle.js from the existing viewer engine.')
