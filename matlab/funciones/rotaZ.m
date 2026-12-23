function T = rotaZ(a)
% Giro de a grados alrededor del eje Z, en matriz 4x4
c = cosd(a); s = sind(a);
T = [c -s 0 0; s c 0 0; 0 0 1 0; 0 0 0 1];
end
